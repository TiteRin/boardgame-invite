import { z } from "zod";

export const createEventSchema = z.object({
    title: z.string("Le titre doit être un texte")
        .trim()
        .min(1, "Le titre est obligatoire")
        .max(100, "Le titre ne doit pas dépasser 100 caractères")
});

export type CreateEventInput = z.infer<typeof createEventSchema>;

export const generateEventIds = (): { id: string, adminToken: string } => {

    const adminToken = crypto.randomUUID();
    const id = crypto.randomUUID().replaceAll("-", "").slice(0, 10);

    return {
        id,
        adminToken,
    }
};
