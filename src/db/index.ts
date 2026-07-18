import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import * as schema from "./schema";

const client = createClient({
    url: import.meta.env.PUBLIC_TURSO_CONN,
    authToken: import.meta.env.PUBLIC_TURSO_TOKEN,

});

export const db = drizzle(client, {schema})