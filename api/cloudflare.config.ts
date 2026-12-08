import { bindings, defineConfig } from "cf/config";

/**
 * Secret-like files were detected but not read or migrated: .env.example, .env.local. Only `secrets.required` entries are migrated.
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 */

export default defineConfig({
	worker: {
		name: "stomp",
		compatibilityDate: "2024-12-07",
		compatibilityFlags: [
			"nodejs_compat",
		],
		entrypoint: "src/index.ts",
		env: {
			DB: bindings.d1({
				name: "stomp",
				id: "6190a1a6-06c4-4806-b0d8-a302c6fc03e6",
			}),
		},
	},
});
