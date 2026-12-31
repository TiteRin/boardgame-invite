import {describe, expect, it} from "vitest";
import {formatDuration, formatPlayers} from "./game-format";

describe("formatDuration", () => {
    it.each([
        [45, "45 min"],
        [60, "1 h"],
        [65, "1 h 05"],
        [90, "1 h 30"],
    ])("%i minutes → %s", (minutes, expected) => {
        expect(formatDuration(minutes)).toBe(expected);
    });
});

describe("formatPlayers", () => {
    it("ne renvoie rien sans information", () => {
        expect(formatPlayers(null, null)).toBeNull();
    });

    it("affiche un intervalle", () => {
        expect(formatPlayers(2, 5)).toBe("2 à 5 joueurs");
    });

    it("n'affiche qu'un nombre si le minimum et le maximum sont égaux", () => {
        expect(formatPlayers(2, 2)).toBe("2 joueurs");
    });

    it("accepte un minimum ou un maximum seul", () => {
        expect(formatPlayers(3, null)).toBe("Dès 3 joueurs");
        expect(formatPlayers(null, 6)).toBe("Jusqu’à 6 joueurs");
    });

    it("met « joueur » au singulier pour un jeu solo", () => {
        expect(formatPlayers(1, 1)).toBe("1 joueur");
        expect(formatPlayers(1, 4)).toBe("1 à 4 joueurs");
    });
});
