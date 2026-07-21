import { defineAction } from "astro:actions";
import { z } from "astro:schema";
import { db } from "../db";
import { consultations } from "../db/schema";

export const server = {
    submitMessage: defineAction ({
        input: z.object({
            name: z.string(),
            email: z.string().email({ message: "Invalid email address" }),
            message:z.string().min(5, { message: "Message too short" }).max(1000, { message: "Message too long" }),
        }),
        handler: async (input) => {
            //console.log("Action recieved, payload",input);

            try{
                await db.insert(consultations).values(input);
                return { success: true};

            }
            
            catch (dbError) {
                console.error("Error here -->",dbError);
                throw new Error("Failed to save consulatation details")
            }
        },
    }),
};