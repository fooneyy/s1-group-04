// Feature: Allergen and Halal Information
// Owner: 2410285

import { useEffect, useState } from "react";
import { ALLERGEN_OPTIONS } from "./allergenOptions";

export function useAllergenOptions() {
    const [allergens, setAllergens] = useState(ALLERGEN_OPTIONS);

    useEffect(() => {
        let active = true;

        // Vitest does not provide a browser base URL for relative fetches.
        if (typeof window === "undefined" || !window.location?.origin) {
            return;
        }

        fetch("/data/allergens.json")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Could not load allergen options");
                }
                return response.json();
            })
            .then((data) => {
                if (
                    active &&
                    Array.isArray(data.allergens) &&
                    data.allergens.length > 0 &&
                    data.allergens.every(
                        (allergen) => typeof allergen === "string"
                    )
                ) {
                    setAllergens(data.allergens);
                }
            })
            .catch((error) => {
                if (active) {
                    console.warn(
                        "Using default allergen options:",
                        error.message
                    );
                }
            });

        return () => {
            active = false;
        };
    }, []);

    return allergens;
}