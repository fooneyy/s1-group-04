import { memo } from "react";
import AllergenHalalInfo from "../features/allergens/AllergenHalalInfo";

function MenuItemCard({ item, onAdd, isFavorite, onToggleFavorite }) {
    const available = item.available !== false;

    return (
        <article className="card menu-card">
            <button
                type="button"
                className="favorite-button"
                aria-label={`${isFavorite ? "Remove from" : "Add to"} favourites: ${item.name}`}
                aria-pressed={isFavorite}
                onClick={() => onToggleFavorite(item)}
            >
                {isFavorite ? "♥" : "♡"}
            </button>
            {item.photoUrl ? (
                <img className="photo" alt={item.name} loading="lazy"/>
            ) : (
                <div className="thumb" aria-hidden="true">
                    {item.name.charAt(0)}
                </div>
            )}

            <p className="tag">{item.category}</p>
            <h3>{item.name}</h3>
            <p className="muted">{item.description}</p>
            <AllergenHalalInfo item={item} />
            <p className="price">RM {item.price.toFixed(2)}</p>
            <button
                className="btn"
                disabled={!available}
                onClick={() => onAdd(item)}
            >
                {available ? "Add to cart" : "Sold out"}
            </button>
        </article>
    );
}

export default memo(MenuItemCard);