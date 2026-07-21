import { defineAction } from "astro:actions";
import { z } from "astro:schema";
import { db } from "../db";
import { consultations } from "../db/schema";

export const server = {
    submitMessage: defineAction({
        input: z.object({
            name: z.string(),
            email: z.string().email(),
            message:z.string(),
        }),
        handler: async (input) => {
            await db.insert(consultations).values(input);
            return { success: true};
        },
    }),
};