import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FavoritesPage from "../pages/FavoritesPage.jsx";
import FavoritesProvider from "../context/FavoritesProvider.jsx";
import MenuList from "../components/MenuList.jsx";

vi.mock("../hooks/useCart.js", () => ({
    default: () => ({
        addToCart: vi.fn(),
    }),
}));

vi.mock("../hooks/useAuth.js", () => ({
    useAuth: () => ({ user: { uid: "student-1" } }),
}));

describe("Favourites", () => {
    it("saves menu items to the favourites page and lets users remove them", async () => {
        const user = userEvent.setup();
        const item = {
            id: "nasi-lemak",
            vendorId: "vendor-1",
            name: "Nasi Lemak",
            description: "Coconut rice",
            price: 7.5,
            category: "Rice",
        };

        localStorage.removeItem("campuseats-favourites-student-1");

        render(
            <FavoritesProvider>
                <MenuList items={[item]} />
                <FavoritesPage />
            </FavoritesProvider>,
        );

        expect(screen.getByText(/haven't saved any favourites yet/i)).toBeInTheDocument();

        await user.click(
            screen.getByRole("button", {
                name: "Add to favourites: Nasi Lemak",
            }),
        );

        expect(screen.getAllByText("Nasi Lemak")).toHaveLength(2);
        expect(
            JSON.parse(
                localStorage.getItem("campuseats-favourites-student-1"),
            ),
        ).toEqual([item]);

        const removeButtons = screen.getAllByRole("button", {
            name: "Remove from favourites: Nasi Lemak",
        });
        await user.click(removeButtons[removeButtons.length - 1]);

        expect(screen.getByText(/haven't saved any favourites yet/i)).toBeInTheDocument();
    });
});
