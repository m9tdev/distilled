import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const PluginCreateInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  name: Schema.String,
}).pipe(T.Http({ method: "POST", path: "/plugins/create" }));
export type PluginCreateInput = typeof PluginCreateInput.Type;

// Output Schema
export const PluginCreateOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type PluginCreateOutput = typeof PluginCreateOutput.Type;

// The operation
/**
 * Create a plugin
 *
 * @param name - The name of the plugin. The `:latest` tag is optional, and is the
default if omitted.

 */
export const PluginCreate = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: PluginCreateInput,
  outputSchema: PluginCreateOutput,
}));
