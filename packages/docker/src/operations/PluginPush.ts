import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const PluginPushInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  name: Schema.String.pipe(T.PathParam()),
}).pipe(T.Http({ method: "POST", path: "/plugins/{name}/push" }));
export type PluginPushInput = typeof PluginPushInput.Type;

// Output Schema
export const PluginPushOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type PluginPushOutput = typeof PluginPushOutput.Type;

// The operation
/**
 * Push a plugin
 *
 * Push a plugin to the registry.
 *
 * @param name - The name of the plugin. The `:latest` tag is optional, and is the
default if omitted.

 */
export const PluginPush = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: PluginPushInput,
  outputSchema: PluginPushOutput,
  errors: [NotFound] as const,
}));
