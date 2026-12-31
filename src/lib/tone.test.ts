import {expect, it} from "vitest";
import {toneAt} from "./tone";

it("suit l'ordre des maquettes et reprend au début", () => {
    expect([0, 1, 2, 3, 4, 5].map(toneAt)).toEqual(["petrol", "amber", "crimson", "orange", "plum", "petrol"]);
});
