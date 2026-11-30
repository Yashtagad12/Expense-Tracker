import { describe, it, expect, beforeEach } from "vitest";

import {
    render,
    screen,
    waitFor,
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import {
    ColorModeProvider,
    useColorMode,
} from "./ColorModeContext";

function ThemeTestComponent() {
    const { mode, toggleColorMode } = useColorMode();

    return (
        <div>
            <p>Theme: {mode}</p>

            <button onClick={toggleColorMode}>
                Change theme
            </button>
        </div>
    );
}

describe("ColorModeContext", () => {
    beforeEach(() => {
        localStorage.clear();
    });

    it("loads the saved theme from Local Storage", () => {
        localStorage.setItem("Monetra-color-mode", "dark");

        render(
            <ColorModeProvider>
                <ThemeTestComponent />
            </ColorModeProvider>
        );

        expect(
            screen.getByText("Theme: dark")
        ).toBeInTheDocument();
    });

    it("saves the selected theme in Local Storage", async () => {
        const user = userEvent.setup();

        render(
            <ColorModeProvider>
                <ThemeTestComponent />
            </ColorModeProvider>
        );

        await user.click(
            screen.getByRole("button", { name: "Change theme" })
        );

        await waitFor(() => {
            expect(
                localStorage.getItem("Monetra-color-mode")
            ).toBe("dark");
        });
    });
});