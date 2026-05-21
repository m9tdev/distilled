import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const PluginDisableInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  name: Schema.String.pipe(T.PathParam()),
  force: Schema.optional(Schema.Boolean),
}).pipe(T.Http({ method: "POST", path: "/plugins/{name}/disable" }));
export type PluginDisableInput = typeof PluginDisableInput.Type;

// Output Schema
export const PluginDisableOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type PluginDisableOutput = typeof PluginDisableOutput.Type;

// The operation
/**
 * Disable a plugin
 *
 * @param name - The name of the plugin. The `:latest` tag is optional, and is the
default if omitted.

 * @param force - Force disable a plugin even if still in use.

 */
export const PluginDisable = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: PluginDisableInput,
  outputSchema: PluginDisableOutput,
  errors: [NotFound] as const,
}));
