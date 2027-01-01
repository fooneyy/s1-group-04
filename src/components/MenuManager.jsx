import { useState } from "react";

import { useSubscription } from "../hooks/useSubscription.js";

import {
    subscribeToMenu,
    addMenuItem,
    setItemAvailable,
    deleteMenuItem,
} from "../services/vendors.js";

import { HALAL_STATUSES } from "../features/allergens/allergenOptions.js";
import { useAllergenOptions } from "../features/allergens/useAllergenOptions.js";

import MenuItemDietaryEditor from "../features/allergens/MenuItemDietaryEditor.jsx";

const EMPTY = {
    name: "",
    description: "",
    price: "",
    category: "",
    allergens: [],
    halalStatus: "unknown",
};

function MenuManager({ vendorId }) {
    const ALLERGEN_OPTIONS = useAllergenOptions();

    const { data: menu, metadata } = useSubscription(subscribeToMenu, [vendorId], []);

    const [values, setValues] = useState(EMPTY);
    const [error, setError] = useState("");

    const handleChange = (e) =>
        setValues((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));

    function toggleNewAllergen(allergen) {
        setValues((prev) => ({
            ...prev,
            allergens: prev.allergens.includes(allergen)
                ? prev.allergens.filter((value) => value !== allergen)
                : [...prev.allergens, allergen],
        }));
    }

    async function handleAdd(e) {
        e.preventDefault();

        const price = Number(values.price);

        if (!values.name.trim() || !(price > 0)) {
            return setError("Name and a price above 0 are required.");
        }

        setError("");

        try {
            await addMenuItem(vendorId, {
                ...values,
                name: values.name.trim(),
                price,
                photoUrl: values.photoUrl || null,
                allergens: Array.isArray(values.allergens)
                    ? values.allergens
                    : [],
                halalStatus: HALAL_STATUSES.some(
                    (status) => status.value === values.halalStatus,
                )
                    ? values.halalStatus
                    : "unknown",
                available: true,
            });

            setValues(EMPTY);
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <div className="dash-grid">
            {metadata.fromCache && (
                <p className="cache-note">
                    You are viewing cached data. Changes may not be reflected yet.
                </p>
            )}
            <ul className="card cart-list">
                {menu.map((item) => (
                    <li key={item.id} className="cart-line">
                        <p className="cart-name">
                            {item.name} · RM {Number(item.price).toFixed(2)}
                        </p>

                        <label>
                            <input
                                type="checkbox"
                                checked={item.available}
                                onChange={(e) =>
                                    setItemAvailable(
                                        vendorId,
                                        item.id,
                                        e.target.checked,
                                    )
                                }
                            />{" "}
                            Available
                        </label>

                        <button
                            type="button"
                            className="link danger"
                            onClick={() => deleteMenuItem(vendorId, item.id)}
                        >
                            Delete
                        </button>

                        <MenuItemDietaryEditor
                            vendorId={vendorId}
                            item={item}
                        />
                        {item.pending && (
                            <small className="pending-note">
                                Waiting to send.
                            </small>
                        )}
                    </li>
                ))}
            </ul>

            <form className="card form" onSubmit={handleAdd}>
                <h3>Add an item</h3>

                {["name", "description", "price", "category"].map((f) => (
                    <input
                        key={f}
                        name={f}
                        type={f === "price" ? "number" : "text"}
                        step={f === "price" ? "0.01" : undefined}
                        value={values[f]}
                        onChange={handleChange}
                    />
                ))}

                <label htmlFor="new-halal-status">Halal status</label>

                <select
                    id="new-halal-status"
                    name="halalStatus"
                    value={values.halalStatus}
                    onChange={handleChange}
                >
                    {HALAL_STATUSES.map((status) => (
                        <option value={status.value} key={status.value}>
                            {status.label}
                        </option>
                    ))}
                </select>

                <fieldset className="allergen-editor-options">
                    <legend>Contains these allergens</legend>

                    {ALLERGEN_OPTIONS.map((allergen) => (
                        <label key={allergen}>
                            <input
                                type="checkbox"
                                name="allergens"
                                value={allergen}
                                checked={values.allergens.includes(allergen)}
                                onChange={() => toggleNewAllergen(allergen)}
                            />

                            {allergen}
                        </label>
                    ))}
                </fieldset>

                {error && (
                    <p className="field-error" role="alert">
                        {error}
                    </p>
                )}

                <button type="submit" className="btn">
                    Add item
                </button>
            </form>
        </div>
    );
}

export default MenuManager;
