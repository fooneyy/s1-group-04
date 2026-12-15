// Feature: Allergen and Halal Information
// Owner: 2410285

import { HALAL_STATUSES } from "./allergenOptions.js";

function AllergenHalalInfo({ item }) {
    const allergens = Array.isArray(item.allergens) ? item.allergens : [];

    const status =
        HALAL_STATUSES.find((entry) => entry.value === item.halalStatus) ??
        HALAL_STATUSES[0];

    return (
        <section
            className="food-info"
            aria-label={`Dietary information for ${item.name}`}
        >
            <div className="food-info-row">
                <span className={`halal-badge halal-${status.value}`}>
                    {status.value === "vendor-declared-halal" ? "✓ " : ""}
                    {status.label}
                </span>
            </div>

            <div className="allergen-info">
                <strong>Allergens:</strong>{" "}
                {allergens.length > 0 ? (
                    <span className="allergen-tags">
                        {allergens.map((allergen) => (
                            <span className="allergen-tag" key={allergen}>
                                {allergen}
                            </span>
                        ))}
                    </span>
                ) : (
                    <span className="muted">Not specified</span>
                )}
            </div>

            <p className="food-info-note">
                Information is provided by the vendor. Please confirm
                ingredients and cross-contact risks with the vendor if you have
                an allergy.
            </p>
        </section>
    );
}

export default AllergenHalalInfo;
