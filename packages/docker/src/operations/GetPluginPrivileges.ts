import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const GetPluginPrivilegesInput =
  /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
    remote: Schema.String,
  }).pipe(T.Http({ method: "GET", path: "/plugins/privileges" }));
export type GetPluginPrivilegesInput = typeof GetPluginPrivilegesInput.Type;

// Output Schema
export const GetPluginPrivilegesOutput =
  /*@__PURE__*/ /*#__PURE__*/ Schema.Array(
    Schema.Struct({
      Name: Schema.optional(Schema.String),
      Description: Schema.optional(Schema.String),
      Value: Schema.optional(Schema.Array(Schema.String)),
    }),
  );
export type GetPluginPrivilegesOutput = typeof GetPluginPrivilegesOutput.Type;

// The operation
/**
 * Get plugin privileges
 *
 * @param remote - The name of the plugin. The `:latest` tag is optional, and is the
default if omitted.

 */
export const GetPluginPrivileges = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: GetPluginPrivilegesInput,
  outputSchema: GetPluginPrivilegesOutput,
}));
