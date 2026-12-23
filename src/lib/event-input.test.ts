import {describe, expect, it, vi, afterEach} from "vitest";
import {generateEventIds, createEventSchema} from "#/lib/event-input";

describe("createEventSchema", () => {

    it("renvoie le titre sans espace autour", () => {
        expect(createEventSchema.parse({title: '   Soirée jeux   '})).toEqual({title: 'Soirée jeux'});
    });

    it('refuse un titre vide', () => {
        expect(() => createEventSchema.parse({title: '     '})).toThrow();
    });

    it('refuse un titre de plus de 100 caractères', () => {
        expect(() => createEventSchema.parse({title: 'a'.repeat(101)})).toThrow();
    });

    it("refuse ce qui n’est pas un objet avec un titre texte", () => {
        expect(() => createEventSchema.parse(null)).toThrow();
        expect(() => createEventSchema.parse({title: 42})).toThrow();
    });
});

describe("generateEventIds", () => {

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("génère un id public de 10 caractères et un token UUID", () => {
        const { id, adminToken } = generateEventIds();
        expect(id).toMatch(/^[0-9a-f]{10}$/)
        expect(adminToken).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
    });

    it("génère des valeurs différentes à chaque appel", () => {
        const a = generateEventIds();
        const b = generateEventIds();

        expect(a.id).not.toBe(b.id);
        expect(a.adminToken).not.toBe(b.adminToken);
    });

    it("l’id public ne révèle rien du token admin", () => {
        vi.spyOn(crypto, 'randomUUID')
            .mockReturnValueOnce('aaaaaaaa-aaaa-4aaa-aaaa-aaaaaaaaaaaa')
            .mockReturnValueOnce('bbbbbbbb-bbbb-4bbb-bbbb-bbbbbbbbbbbb')
        const { id, adminToken } = generateEventIds()
        expect(adminToken.replaceAll('-', '')).not.toContain(id)
    });
})
