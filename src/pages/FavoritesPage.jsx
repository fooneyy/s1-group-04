import MenuList from "../components/MenuList.jsx";
import useFavorites from "../hooks/useFavorites.js";

function FavoritesPage() {
    const { favorites } = useFavorites();

    return (
        <section>
            <h2 className="section-title">My Favourites</h2>
            {favorites.length === 0 ? (
                <p className="muted" role="status">
                    You haven&apos;t saved any favourites yet. Browse a menu and
                    tap the heart to save an item.
                </p>
            ) : (
                <MenuList items={favorites} />
            )}
        </section>
    );
}

export default FavoritesPage;
