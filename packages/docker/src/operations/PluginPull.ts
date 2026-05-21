import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const PluginPullInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  remote: Schema.String,
  name: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "POST", path: "/plugins/pull" }));
export type PluginPullInput = typeof PluginPullInput.Type;

// Output Schema
export const PluginPullOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type PluginPullOutput = typeof PluginPullOutput.Type;

// The operation
/**
 * Install a plugin
 *
 * Pulls and installs a plugin. After the plugin is installed, it can be
 * enabled using the [`POST /plugins/{name}/enable` endpoint](#operation/PostPluginsEnable).
 *
 * @param remote - Remote reference for plugin to install.

The `:latest` tag is optional, and is used as the default if omitted.

 * @param name - Local name for the pulled plugin.

The `:latest` tag is optional, and is used as the default if omitted.

 * @param X-Registry-Auth - A base64url-encoded auth configuration to use when pulling a plugin
from a registry.

Refer to the [authentication section](#section/Authentication) for
details.

 */
export const PluginPull = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: PluginPullInput,
  outputSchema: PluginPullOutput,
}));
