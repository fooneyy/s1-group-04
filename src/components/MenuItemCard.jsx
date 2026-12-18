import { memo } from "react";
import AllergenHalalInfo from "../features/allergens/AllergenHalalInfo";

function MenuItemCard({ item, onAdd, isFavorite, onToggleFavorite }) {

    // Opening Hours and Sold Out feature
    const isSoldOut = item.soldOut === true;
    const available = item.available !== false && !isSoldOut;

    // Prevent errors if the price is missing or invalid
    const hasValidPrice =
        typeof item.price === "number" &&
        Number.isFinite(item.price);

    return (
        <article className="card menu-card">

            {/* Existing favourite feature */}
            <button
                type="button"
                className="favorite-button"
                aria-label={`${isFavorite ? "Remove from" : "Add to"} favourites: ${item.name}`}
                aria-pressed={isFavorite}
                onClick={() => onToggleFavorite(item)}
            >
                {isFavorite ? "♥" : "♡"}
            </button>

            {/* Food image */}
            {item.photoUrl ? (
                <img
                    className="photo"
                    src={item.photoUrl}
                    alt={item.name}
                    loading="lazy"
                />
            ) : (
                <div className="thumb" aria-hidden="true">
                    {item.name?.charAt(0) || "?"}
                </div>
            )}

            <p className="tag">{item.category}</p>

            <h3>{item.name}</h3>

            {/* Sold Out badge */}
            {isSoldOut && (
                <span className="sold-out-badge">
                    SOLD OUT
                </span>
            )}

            <p className="muted">{item.description}</p>

            {/* Existing Allergen and Halal feature */}
            <AllergenHalalInfo item={item} />

            {/* Food price */}
            <p className="price">
                {hasValidPrice
                    ? `RM ${item.price.toFixed(2)}`
                    : "Price unavailable"}
            </p>

            {/* Add to cart */}
            <button
                type="button"
                className="btn"
                disabled={!available || !hasValidPrice}
                onClick={() => onAdd(item)}
            >
                {!available
                    ? "Sold out"
                    : !hasValidPrice
                    ? "Unavailable"
                    : "Add to cart"}
            </button>

        </article>
    );
}

export default memo(MenuItemCard);