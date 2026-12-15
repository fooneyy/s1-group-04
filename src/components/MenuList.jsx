import { useMemo, useState } from "react";
import MenuItemCard from "./MenuItemCard.jsx";
import useCart from "../hooks/useCart.js";
import useFavorites from "../hooks/useFavorites.js";
import AllergenFilter from "../features/allergens/AllergenFilter.jsx";

function MenuList({ items }) {
    const { addToCart } = useCart();
    const { isFavorite, toggleFavorite } = useFavorites();

    const [excludedAllergens, setExcludedAllergens] = useState([]);

    const filteredItems = useMemo(() => {
        if (excludedAllergens.length === 0) {
            return items;
        }

        return items.filter((item) => {
            const itemAllergens = Array.isArray(item.allergens)
                ? item.allergens
                : [];

            return !itemAllergens.some((allergen) =>
                excludedAllergens.includes(allergen),
            );
        });
    }, [items, excludedAllergens]);

    return (
        <>
            <AllergenFilter
                selected={excludedAllergens}
                onChange={setExcludedAllergens}
            />

            {filteredItems.length === 0 ? (
                <p className="muted" role="status">
                    No menu items match your allergen filters. Try clearing one
                    or more filters.
                </p>
            ) : (
                <div className="grid">
                    {filteredItems.map((item) => (
                        <MenuItemCard
                            key={item.id}
                            item={item}
                            onAdd={addToCart}
                            isFavorite={isFavorite(item)}
                            onToggleFavorite={toggleFavorite}
                        />
                    ))}
                </div>
            )}
        </>
    );
}

export default MenuList;
