import { useMemo, useState } from "react";
import MenuItemCard from "./MenuItemCard.jsx";
import useCart from "../hooks/useCart.js";
import useFavorites from "../hooks/useFavorites.js";
import AllergenFilter from "../features/allergens/AllergenFilter.jsx";

function MenuList({ items }) {
    const { addToCart } = useCart();
    const { isFavorite, toggleFavorite } = useFavorites();

    const [excludedAllergens, setExcludedAllergens] = useState([]);

    // Opening Hours and Sold Out feature
    const [availableOnly, setAvailableOnly] = useState(false);

    const filteredItems = useMemo(() => {
        return items.filter((item) => {

            // Existing allergen filtering
            const itemAllergens = Array.isArray(item.allergens)
                ? item.allergens
                : [];

            const matchesAllergenFilter = !itemAllergens.some(
                (allergen) => excludedAllergens.includes(allergen)
            );

            // New availability filtering
            const isAvailable =
                item.soldOut !== true &&
                item.available !== false;

            const matchesAvailabilityFilter =
                !availableOnly || isAvailable;

            return (
                matchesAllergenFilter &&
                matchesAvailabilityFilter
            );
        });
    }, [items, excludedAllergens, availableOnly]);

    // Prevent unavailable items from being added to cart
    function handleAddToCart(item) {
        if (
            item.soldOut === true ||
            item.available === false
        ) {
            return;
        }

        addToCart(item);
    }

    return (
        <>
            {/* Existing allergen filter */}
            <AllergenFilter
                selected={excludedAllergens}
                onChange={setExcludedAllergens}
            />

            {/* New availability filter */}
            <div className="menu-availability-filter">
                <label>
                    <input
                        type="checkbox"
                        checked={availableOnly}
                        onChange={(e) =>
                            setAvailableOnly(e.target.checked)
                        }
                    />

                    {" "}Show available items only
                </label>

                <p className="muted">
                    Showing {filteredItems.length} of{" "}
                    {items.length} menu items
                </p>
            </div>

            {/* Menu items */}
            {filteredItems.length === 0 ? (
                <p className="muted" role="status">
                    {items.length === 0
                        ? "No menu items are available yet."
                        : "No menu items match your filters. Try clearing one or more filters."}
                </p>
            ) : (
                <div className="grid">
                    {filteredItems.map((item) => (
                        <MenuItemCard
                            key={item.id}
                            item={item}
                            onAdd={handleAddToCart}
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