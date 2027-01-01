// Feature: Allergen and Halal Information
// Owner: 2410285

import { use, useEffect, useState } from "react";
import { ALLERGEN_OPTIONS, HALAL_STATUSES } from "./allergenOptions";

export function useAllergenOptions() {
    const [allergens, setAllergens] = useState([ALLERGEN_OPTIONS]);

    useEffect(() => {
        let active = true;

        fetch("/api/allergens.json")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Could not load allergen options");
                }
                return response.json();
            })
            .then((data) => {
                if (active && Array.isArray(data.allergens) && data.allergens.length > 0) {
                    setAllergens(data.allergens);
                }
            })
            .catch((error) => {
                console.error("Error fetching allergen options:", error);
            });

        return () => {
            active = false;
        };
    }, []);

    return allergens;   
}