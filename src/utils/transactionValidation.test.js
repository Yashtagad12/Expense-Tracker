import { describe, it, expect } from "vitest";

import { validateTransaction } from "./transactionValidation";

describe("Transaction Validation", () => {
    const validTransaction = {
        title: "Monthly Salary",
        category: "Salary",
        date: "2026-10-01",
        amount: 45000,
        type: "income",
    };

    it("returns no errors for valid transaction data", () => {
        expect(
            validateTransaction(validTransaction)
        ).toEqual({});
    });

    it("requires a transaction title", () => {
        const transaction = {
            ...validTransaction,
            title: "",
        };

        expect(
            validateTransaction(transaction)
        ).toHaveProperty("title");
    });

    it("rejects a missing category", () => {
        const transaction = {
            ...validTransaction,
            category: "",
        };

        expect(
            validateTransaction(transaction)
        ).toHaveProperty("category");
    });

    it("rejects zero amounts", () => {
        const transaction = {
            ...validTransaction,
            amount: 0,
        };

        expect(
            validateTransaction(transaction)
        ).toHaveProperty("amount");
    });

    it("rejects negative amounts", () => {
        const transaction = {
            ...validTransaction,
            amount: -500,
        };

        expect(
            validateTransaction(transaction)
        ).toHaveProperty("amount");
    });

    it("rejects invalid transaction types", () => {
        const transaction = {
            ...validTransaction,
            type: "transfer",
        };

        expect(
            validateTransaction(transaction)
        ).toHaveProperty("type");
    });

    it("can report multiple validation errors together", () => {
        const transaction = {
            title: "",
            category: "",
            date: "",
            amount: "",
            type: "invalid",
        };

        const errors = validateTransaction(transaction);

        expect(Object.keys(errors)).toHaveLength(5);
    });
});