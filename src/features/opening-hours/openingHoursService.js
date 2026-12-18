import {
    doc,
    updateDoc
} from 'firebase/firestore'

import { db } from '../../firebase.js'

import {
    subscribeToVendor,
    subscribeToMenu,
    setItemAvailable
} from '../../services/vendors.js'


// Update shop opening hours

export async function updateOpeningHours(
    vendorId,
    openingTime,
    closingTime
) {
    if (!vendorId) {
        throw new Error('Vendor ID is missing.')
    }

    const validTime = /^([01]\d|2[0-3]):[0-5]\d$/

    if (
        !validTime.test(openingTime) ||
        !validTime.test(closingTime)
    ) {
        throw new Error(
            'Please enter valid opening and closing times.'
        )
    }

    if (openingTime >= closingTime) {
        throw new Error(
            'Closing time must be after opening time.'
        )
    }

    const vendorRef = doc(
        db,
        'vendors',
        vendorId
    )

    await updateDoc(vendorRef, {
        openHours: `${openingTime} - ${closingTime}`
    })
}


// Update food sold-out status

export async function updateSoldOutStatus(
    vendorId,
    itemId,
    soldOut
) {
    if (!vendorId || !itemId) {
        throw new Error(
            'Vendor or item ID is missing.'
        )
    }

    if (typeof soldOut !== 'boolean') {
        throw new Error(
            'Invalid sold-out status.'
        )
    }

    // Reuse the group's availability service
    // Updates both available and soldOut fields

    await setItemAvailable(
        vendorId,
        itemId,
        !soldOut
    )
}


// Listen to vendor information

export function subscribeToOpeningHours(
    vendorId,
    onData,
    onError
) {
    return subscribeToVendor(
        vendorId,
        onData,
        onError
    )
}


// Listen to menu availability

export function subscribeToMenuAvailability(
    vendorId,
    onData,
    onError
) {
    return subscribeToMenu(
        vendorId,
        onData,
        onError
    )
}