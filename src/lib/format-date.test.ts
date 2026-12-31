import {expect, it} from "vitest";
import {formatDate} from "./format-date";

it("écrit la date en toutes lettres", () => {
    expect(formatDate("2027-01-16")).toBe("samedi 16 janvier 2027");
});
