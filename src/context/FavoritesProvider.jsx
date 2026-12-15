import { useCallback, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";
import { useAuth } from "../hooks/useAuth.js";
import { FavoritesContext } from "./favorites-context.js";

function favoriteKey(item) {
    return `${item.vendorId ?? ""}:${item.id}`;
}

export function FavoritesProvider({ children }) {
    const { user } = useAuth();
    const [storedFavorites, setFavorites] = useLocalStorage(
        user ? `campuseats-favourites-${user.uid}` : null,
        [],
    );
    const favorites = useMemo(
        () => (Array.isArray(storedFavorites) ? storedFavorites : []),
        [storedFavorites],
    );

    const isFavorite = useCallback(
        (item) => favorites.some((favorite) => favoriteKey(favorite) === favoriteKey(item)),
        [favorites],
    );

    const toggleFavorite = useCallback(
        (item) => {
            setFavorites((current) => {
                const currentFavorites = Array.isArray(current) ? current : [];
                const key = favoriteKey(item);
                return currentFavorites.some((favorite) => favoriteKey(favorite) === key)
                    ? currentFavorites.filter((favorite) => favoriteKey(favorite) !== key)
                    : [...currentFavorites, item];
            });
        },
        [setFavorites],
    );

    const value = useMemo(
        () => ({ favorites, isFavorite, toggleFavorite }),
        [favorites, isFavorite, toggleFavorite],
    );

    return (
        <FavoritesContext.Provider value={value}>
            {children}
        </FavoritesContext.Provider>
    );
}

export default FavoritesProvider;
