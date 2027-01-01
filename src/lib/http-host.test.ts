import {describe, expect, it} from "vitest";
import {httpHost} from "./http-host";

describe("httpHost", () => {
    it("renvoie le domaine sans www", () => {
        expect(httpHost("https://www.example.com/regles.pdf")).toBe("example.com");
        expect(httpHost("http://example.com")).toBe("example.com");
    });

    it.each(["javascript:alert(1)", "data:text/html,x", "regles.pdf", ""])("refuse %j", (url) => {
        expect(httpHost(url)).toBeNull();
    });
});
