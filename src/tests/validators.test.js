import { describe, test, expect } from "vitest";
import { validarEmail, validarEdad, validarNombre } from "../routes/utils/validators.js";

describe("Prueba", () => {
    test("Este siempre debe pasar", () => {
        expect(2+2).toBe(4);
    });
});

    describe("validarEmail", () => {
        test("aceptar email valido", () => {
            expect(validarEmail("test@example.com")).toBe(null);
        });

        test("rechaza email sin @",() => {
            expect(validarEmail("testexample.com")).toContain("invalido");
        });

        test("rechaza email vacio", () => {
            expect(validarEmail("")).toContain("requerido");
        });

        test("rechaza email null",() => {
            expect(validarEmail(null)).toContain("requerido");

        });
    });