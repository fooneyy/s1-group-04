// Feature: Allergen and Halal Information
// Owner: 2410285

import { useAllergenOptions } from "./useAllergenOptions.js";

function AllergenFilter({ selected, onChange }) {
    const ALLERGEN_OPTIONS = useAllergenOptions();

    function toggle(allergen) {
        onChange(
            selected.includes(allergen)
                ? selected.filter((value) => value !== allergen)
                : [...selected, allergen],
        );
    }

    return (
        <section
            className="card allergen-filter"
            aria-labelledby="allergen-filter-title"
        >
            <div className="row allergen-filter-heading">
                <div>
                    <h3 id="allergen-filter-title">Allergen filter</h3>

                    <p className="muted">
                        Hide menu items containing selected allergens.
                    </p>
                </div>

                {selected.length > 0 && (
                    <button
                        type="button"
                        className="btn btn-small btn-outline"
                        onClick={() => onChange([])}
                    >
                        Clear filters
                    </button>
                )}
            </div>

            <div className="allergen-filter-options">
                {ALLERGEN_OPTIONS.map((allergen) => (
                    <label className="allergen-checkbox" key={allergen}>
                        <input
                            type="checkbox"
                            checked={selected.includes(allergen)}
                            onChange={() => toggle(allergen)}
                        />

                        {allergen}
                    </label>
                ))}
            </div>
        </section>
    );
}

export default AllergenFilter;
