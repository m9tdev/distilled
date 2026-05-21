import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const PluginUpgradeInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  name: Schema.String.pipe(T.PathParam()),
  remote: Schema.String,
}).pipe(T.Http({ method: "POST", path: "/plugins/{name}/upgrade" }));
export type PluginUpgradeInput = typeof PluginUpgradeInput.Type;

// Output Schema
export const PluginUpgradeOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type PluginUpgradeOutput = typeof PluginUpgradeOutput.Type;

// The operation
/**
 * Upgrade a plugin
 *
 * @param name - The name of the plugin. The `:latest` tag is optional, and is the
default if omitted.

 * @param remote - Remote reference to upgrade to.

The `:latest` tag is optional, and is used as the default if omitted.

 * @param X-Registry-Auth - A base64url-encoded auth configuration to use when pulling a plugin
from a registry.

Refer to the [authentication section](#section/Authentication) for
details.

 */
export const PluginUpgrade = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: PluginUpgradeInput,
  outputSchema: PluginUpgradeOutput,
  errors: [NotFound] as const,
}));
