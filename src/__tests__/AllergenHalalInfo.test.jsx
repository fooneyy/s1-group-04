// Feature: Allergen and Halal Information
// Owner: 2410285

import {
    describe,
    it,
    expect,
    vi,
    beforeEach,
    afterEach,
} from "vitest";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import AllergenHalalInfo from "../features/allergens/AllergenHalalInfo.jsx";
import AllergenFilter from "../features/allergens/AllergenFilter.jsx";
import MenuList from "../components/MenuList.jsx";
import FavoritesProvider from "../context/FavoritesProvider.jsx";

import { ALLERGEN_OPTIONS } from "../features/allergens/allergenOptions.js";

// Mock allergen JSON fetch using the existing allergen options.
beforeEach(() => {
    vi.stubGlobal(
        "fetch",
        vi.fn(() =>
            Promise.resolve({
                ok: true,
                json: () =>
                    Promise.resolve({
                        allergens: ALLERGEN_OPTIONS,
                    }),
            })
        )
    );
});

afterEach(() => {
    vi.unstubAllGlobals();
});

vi.mock("../hooks/useCart.js", () => ({
    default: () => ({
        addToCart: vi.fn(),
    }),
}));

vi.mock("../hooks/useAuth.js", () => ({
    useAuth: () => ({ user: { uid: "student-1" } }),
}));

describe("Allergen and Halal Information", () => {
    it("shows vendor-declared halal status and allergens", () => {
        render(
            <AllergenHalalInfo
                item={{
                    name: "Test meal",
                    halalStatus: "vendor-declared-halal",
                    allergens: ["Milk", "Wheat"],
                }}
            />
        );

        expect(
            screen.getByText(/Vendor declared halal/i)
        ).toBeInTheDocument();

        expect(screen.getByText("Milk")).toBeInTheDocument();
        expect(screen.getByText("Wheat")).toBeInTheDocument();
    });

    it("does not claim halal certification when status is missing", () => {
        render(<AllergenHalalInfo item={{ name: "Test meal" }} />);

        expect(screen.getByText("Not provided")).toBeInTheDocument();
        expect(screen.getByText("Not specified")).toBeInTheDocument();
    });

    it("hides menu items containing a selected allergen", async () => {
        const user = userEvent.setup();

        render(
            <FavoritesProvider>
                <MenuList
                    items={[
                        {
                            id: "a",
                            name: "Peanut noodles",
                            description: "",
                            price: 5,
                            category: "Meals",
                            allergens: ["Peanuts"],
                        },
                        {
                            id: "b",
                            name: "Plain rice",
                            description: "",
                            price: 3,
                            category: "Meals",
                            allergens: [],
                        },
                    ]}
                />
            </FavoritesProvider>
        );

        expect(screen.getByText("Peanut noodles")).toBeInTheDocument();
        expect(screen.getByText("Plain rice")).toBeInTheDocument();

        await user.click(
            screen.getByRole("checkbox", {
                name: "Peanuts",
            })
        );

        expect(
            screen.queryByText("Peanut noodles")
        ).not.toBeInTheDocument();

        expect(screen.getByText("Plain rice")).toBeInTheDocument();
    });

    it("adds allergen filter selections", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(
            <AllergenFilter
                selected={[]}
                onChange={onChange}
            />
        );

        await user.click(
            screen.getByRole("checkbox", {
                name: "Peanuts",
            })
        );

        expect(onChange).toHaveBeenCalledWith(["Peanuts"]);
    });
});