import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const PluginSetInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  name: Schema.String.pipe(T.PathParam()),
}).pipe(T.Http({ method: "POST", path: "/plugins/{name}/set" }));
export type PluginSetInput = typeof PluginSetInput.Type;

// Output Schema
export const PluginSetOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type PluginSetOutput = typeof PluginSetOutput.Type;

// The operation
/**
 * Configure a plugin
 *
 * @param name - The name of the plugin. The `:latest` tag is optional, and is the
default if omitted.

 */
export const PluginSet = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: PluginSetInput,
  outputSchema: PluginSetOutput,
  errors: [NotFound] as const,
}));
