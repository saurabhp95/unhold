import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { t as ActionCalledFromServerError, tt as AstroError } from "./errors-data_BNAkg_Sy.mjs";
import { i as setOnSetGetEnv, n as getEnv$1, t as createInvalidVariablesError } from "./runtime_CDRaSTCk.mjs";
import { c as createActionsProxy, l as createGetActionPath, n as defineAction } from "./server_7x6Fgdfj.mjs";
import { u as pipelineSymbol } from "./constants_DtYtLtFc.mjs";
import * as mod from "zod/v4";
import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
//#region node_modules/astro/dist/env/validators.js
function getEnvFieldType(options) {
	const optional = options.optional ? options.default !== void 0 ? false : true : false;
	let type;
	if (options.type === "enum") type = options.values.map((v) => `'${v}'`).join(" | ");
	else type = options.type;
	return `${type}${optional ? " | undefined" : ""}`;
}
var stringValidator = ({ max, min, length, url, includes, startsWith, endsWith }) => (input) => {
	if (typeof input !== "string") return {
		ok: false,
		errors: ["type"]
	};
	const errors = [];
	if (max !== void 0 && !(input.length <= max)) errors.push("max");
	if (min !== void 0 && !(input.length >= min)) errors.push("min");
	if (length !== void 0 && !(input.length === length)) errors.push("length");
	if (url !== void 0 && !URL.canParse(input)) errors.push("url");
	if (includes !== void 0 && !input.includes(includes)) errors.push("includes");
	if (startsWith !== void 0 && !input.startsWith(startsWith)) errors.push("startsWith");
	if (endsWith !== void 0 && !input.endsWith(endsWith)) errors.push("endsWith");
	if (errors.length > 0) return {
		ok: false,
		errors
	};
	return {
		ok: true,
		value: input
	};
};
var numberValidator = ({ gt, min, lt, max, int }) => (input) => {
	const num = Number.parseFloat(input ?? "");
	if (isNaN(num)) return {
		ok: false,
		errors: ["type"]
	};
	const errors = [];
	if (gt !== void 0 && !(num > gt)) errors.push("gt");
	if (min !== void 0 && !(num >= min)) errors.push("min");
	if (lt !== void 0 && !(num < lt)) errors.push("lt");
	if (max !== void 0 && !(num <= max)) errors.push("max");
	if (int !== void 0) {
		const isInt = Number.isInteger(num);
		if (!(int ? isInt : !isInt)) errors.push("int");
	}
	if (errors.length > 0) return {
		ok: false,
		errors
	};
	return {
		ok: true,
		value: num
	};
};
var booleanValidator = (input) => {
	const bool = input === "true" ? true : input === "false" ? false : void 0;
	if (typeof bool !== "boolean") return {
		ok: false,
		errors: ["type"]
	};
	return {
		ok: true,
		value: bool
	};
};
var enumValidator = ({ values }) => (input) => {
	if (!(typeof input === "string" ? values.includes(input) : false)) return {
		ok: false,
		errors: ["type"]
	};
	return {
		ok: true,
		value: input
	};
};
function selectValidator(options) {
	switch (options.type) {
		case "string": return stringValidator(options);
		case "number": return numberValidator(options);
		case "boolean": return booleanValidator;
		case "enum": return enumValidator(options);
	}
}
function validateEnvVariable(value, options) {
	const isOptional = options.optional || options.default !== void 0;
	if (isOptional && value === void 0) return {
		ok: true,
		value: options.default
	};
	if (!isOptional && value === void 0) return {
		ok: false,
		errors: ["missing"]
	};
	return selectValidator(options)(value);
}
createGetActionPath({
	baseUrl: "/",
	shouldAppendTrailingSlash: true
});
createActionsProxy({ handleAction: async (param, path, context) => {
	const pipeline = context ? Reflect.get(context, pipelineSymbol) : void 0;
	if (!pipeline) throw new AstroError(ActionCalledFromServerError);
	const action = await pipeline.getAction(path);
	if (!action) throw new Error(`Action not found: ${path}`);
	return action.bind(context)(param);
} });
//#endregion
//#region src/db/schema.ts
var schema_exports = /* @__PURE__ */ __exportAll({ consultations: () => consultations });
var consultations = sqliteTable("consulatations", {
	id: integer("id").primaryKey({ autoIncrement: true }),
	name: text("name").notNull(),
	email: text("email").notNull(),
	message: text("message").notNull(),
	createdAt: text("created_at").default((/* @__PURE__ */ new Date()).toISOString())
});
//#endregion
//#region \0virtual:astro:env/internal
var schema = {
	"TURSO_CONN": {
		"context": "server",
		"access": "secret",
		"type": "string"
	},
	"TURSO_TOKEN": {
		"context": "server",
		"access": "secret",
		"type": "string"
	}
};
//#endregion
//#region \0astro:env/server
/** @returns {string} */
var getEnv = (key) => {
	return getEnv$1(key);
};
var _internalGetSecret = (key) => {
	const rawVariable = getEnv(key);
	const variable = rawVariable === "" ? void 0 : rawVariable;
	const options = schema[key];
	const result = validateEnvVariable(variable, options);
	if (result.ok) return result.value;
	throw createInvalidVariablesError(key, getEnvFieldType(options), result);
};
setOnSetGetEnv(() => {
	TURSO_CONN = _internalGetSecret("TURSO_CONN");
	TURSO_TOKEN = _internalGetSecret("TURSO_TOKEN");
});
var TURSO_CONN = _internalGetSecret("TURSO_CONN");
var TURSO_TOKEN = _internalGetSecret("TURSO_TOKEN");
var db = drizzle(createClient({
	url: TURSO_CONN,
	authToken: TURSO_TOKEN
}), { schema: schema_exports });
//#endregion
//#region src/actions/index.ts
var server = { submitMessage: defineAction({
	input: mod.object({
		name: mod.string(),
		email: mod.string().email({ message: "Invalid email address" }),
		message: mod.string().min(5, { message: "Message too short" }).max(1e3, { message: "Message too long" })
	}),
	handler: async (input) => {
		try {
			await db.insert(consultations).values(input);
			return { success: true };
		} catch (dbError) {
			console.error("Error here -->", dbError);
			throw new Error("Failed to save consulatation details");
		}
	}
}) };
//#endregion
export { server };
