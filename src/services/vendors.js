import {
    collection,
    doc,
    onSnapshot,
    query,
    where,
    addDoc,
    setDoc,
    updateDoc,
    deleteDoc,
    writeBatch,
    serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase.js";

const list = (s) => s.docs.map((d) => ({ id: d.id, ...d.data() }));

const HALAL_STATUSES = new Set([
    "unknown",
    "vendor-declared-halal",
    "not-halal",
]);

// Students only see approved stalls (and the rules only allow that query).
export function subscribeToVendors(onData, onError) {
    // TODO 2: const q = query(collection(db, 'vendors'), where(...)) approved must be true
    const q = query(collection(db, "vendors"), where("approved", "==", true));
    return onSnapshot(q, (s) => onData(list(s)), onError);
}

export function subscribeToVendor(vendorId, onData, onError) {
    return onSnapshot(
        doc(db, "vendors", vendorId),
        (snap) =>
            onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
        onError,
    );
}

// Menus are a subcollection: vendors/{vendorId}/menu/{itemId}
export function subscribeToMenu(vendorId, onData, onError) {
    return onSnapshot(
        collection(db, "vendors", vendorId, "menu"), {
            includeMetadataChanges: true,
        },
        (snapshot) => {
            const items = snapshot.docs.map((d) => ({
                id: d.id,
                vendorId,
                ...d.data(),
                pending: d.metadata.hasPendingWrites,
            }));

            onData(items, {
                fromCache: snapshot.metadata.fromCache,
            });
        },
        onError,
    );
}

export function subscribeToMyVendor(uid, onData, onError) {
    const q = query(collection(db, "vendors"), where("ownerUid", "==", uid));
    return onSnapshot(q, (s) => onData(list(s)[0] ?? null), onError);
}

export function subscribeToPendingVendors(onData, onError) {
    const q = query(collection(db, "vendors"), where("approved", "==", false));
    return onSnapshot(q, (s) => onData(list(s)), onError);
}

export function applyAsVendor(user, { name, location, openHours }) {
    return addDoc(collection(db, "vendors"), {
        name,
        location,
        openHours,
        isOpen: false,
        approved: false,
        ownerUid: user.uid,
        createdAt: serverTimestamp(),
    });
}

// Approve the stall AND make its owner a vendor: both or neither.
export async function approveVendor(vendor) {
    const batch = writeBatch(db);
    batch.update(doc(db, "vendors", vendor.id), { approved: true });
    batch.update(doc(db, "users", vendor.ownerUid), { role: "vendor" });
    await batch.commit();
}

export const setVendorOpen = (vendorId, isOpen) =>
    updateDoc(doc(db, "vendors", vendorId), { isOpen });

export async function addMenuItem(vendorId, item) {
    const ref = doc(
        collection(db, "vendors", vendorId, "menu")
    );

    await setDoc(ref, {
        ...item,
        photoUrl: item.photoUrl || null,

        allergens: Array.isArray(item.allergens)
            ? item.allergens
            : [],

        halalStatus: HALAL_STATUSES.has(item.halalStatus)
            ? item.halalStatus
            : "unknown",

        available: true,
        soldOut: false,
    });
}

export const setItemAvailable = (
    vendorId,
    itemId,
    available
) =>
    updateDoc(
        doc(db, "vendors", vendorId, "menu", itemId),
        {
            available: available,
            soldOut: !available,
        }
    );

//Allergen and Halal Information: Update only the dietary fields on one menu item
export const updateMenuItemInfo = (vendorId, itemId, { allergens, halalStatus }, ) =>
    updateDoc(doc(db, "vendors", vendorId, "menu", itemId), {
        allergens: Array.isArray(allergens) ? allergens : [],
        halalStatus: HALAL_STATUSES.has(halalStatus) ? halalStatus : "unknown",
    }, );

export const deleteMenuItem = (vendorId, itemId) =>
    deleteDoc(doc(db, "vendors", vendorId, "menu", itemId));

// One-off: copy public/api/vendors.json into Firestore. A batch writes all or nothing.
export async function seedDemoData(vendors) {
    const batch = writeBatch(db);

    for (const vendorData of vendors) {
        const { menu, id, ...vendor } = vendorData;

        batch.set(doc(db, "vendors", id), {
            ...vendor,
            approved: true,
            ownerUid: null,
        });

        for (const { id: itemId, ...item } of menu) {

            const isAvailable =
                item.available !== false &&
                item.soldOut !== true;

            batch.set(
                doc(db, "vendors", id, "menu", itemId),
                {
                    ...item,

                    allergens: Array.isArray(item.allergens)
                        ? item.allergens
                        : [],

                    halalStatus: HALAL_STATUSES.has(
                        item.halalStatus
                    )
                        ? item.halalStatus
                        : "unknown",

                    available: isAvailable,
                    soldOut: !isAvailable,
                }
            );
        }
    }

    await batch.commit();
}
