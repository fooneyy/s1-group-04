// Feature: Allergen and Halal Information
// Owner: 2410285

import { useEffect, useState } from "react";

import { HALAL_STATUSES } from "./allergenOptions.js";
import { useAllergenOptions } from "./useAllergenOptions.js";

import { updateMenuItemInfo } from "../../services/vendors.js";

function MenuItemDietaryEditor({ vendorId, item }) {
    const ALLERGEN_OPTIONS = useAllergenOptions();

    const [allergens, setAllergens] = useState(
        Array.isArray(item.allergens) ? item.allergens : [],
    );

    const [halalStatus, setHalalStatus] = useState(
        item.halalStatus || "unknown",
    );

    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        setAllergens(Array.isArray(item.allergens) ? item.allergens : []);

        setHalalStatus(item.halalStatus || "unknown");
    }, [item.allergens, item.halalStatus]);

    function toggleAllergen(value) {
        setAllergens((current) =>
            current.includes(value)
                ? current.filter((entry) => entry !== value)
                : [...current, value],
        );
    }

    async function handleSave() {
        setSaving(true);
        setMessage("Waiting to send...");

        updateMenuItemInfo(vendorId, item.id, { allergens, halalStatus })
            .then(() => {
                setMessage("Dietary information saved.");
            })
            .catch((error) => {
                console.error("Error saving dietary information:", error);
                setMessage(`Could not save: ${error.code || error.message || error}`);
            })
            .finally(() => {
                setSaving(false);
            });
    }

    return (
        <div className="dietary-editor">
            <h4>Allergen and halal information</h4>

            <label htmlFor={`halal-${item.id}`}>Halal status</label>

            <select
                id={`halal-${item.id}`}
                value={halalStatus}
                onChange={(event) => setHalalStatus(event.target.value)}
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
                            checked={allergens.includes(allergen)}
                            onChange={() => toggleAllergen(allergen)}
                        />

                        {allergen}
                    </label>
                ))}
            </fieldset>

            <button
                type="button"
                className="btn btn-small"
                disabled={saving}
                onClick={handleSave}
            >
                {saving ? "Saving…" : "Save dietary information"}
            </button>

            {message && (
                <p className="muted" role="status">
                    {message}
                </p>
            )}
        </div>
    );
}

fun

export default MenuItemDietaryEditor;
