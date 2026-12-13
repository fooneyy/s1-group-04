import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ErrorMessage } from "../components/Status.jsx";

describe("ErrorMessage", () => {
    it("renders Error objects as readable text", () => {
        render(<ErrorMessage message={new Error("Missing or insufficient permissions.")} />);

        expect(screen.getByRole("alert")).toHaveTextContent(
            "Could not load menus: Missing or insufficient permissions.",
        );
    });
});
