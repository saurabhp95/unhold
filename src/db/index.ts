import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import * as schema from "./schema";
import {TURSO_CONN, TURSO_TOKEN} from "astro:env/server";

const client = createClient({
    url: TURSO_CONN,
    authToken: TURSO_TOKEN,

});

export const db = drizzle(client, {schema})