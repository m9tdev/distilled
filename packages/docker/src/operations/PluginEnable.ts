import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const PluginEnableInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  name: Schema.String.pipe(T.PathParam()),
  timeout: Schema.optional(Schema.Number),
}).pipe(T.Http({ method: "POST", path: "/plugins/{name}/enable" }));
export type PluginEnableInput = typeof PluginEnableInput.Type;

// Output Schema
export const PluginEnableOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type PluginEnableOutput = typeof PluginEnableOutput.Type;

// The operation
/**
 * Enable a plugin
 *
 * @param name - The name of the plugin. The `:latest` tag is optional, and is the
default if omitted.

 * @param timeout - Set the HTTP client timeout (in seconds)
 */
export const PluginEnable = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: PluginEnableInput,
  outputSchema: PluginEnableOutput,
  errors: [NotFound] as const,
}));
