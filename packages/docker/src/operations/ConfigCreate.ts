import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { Conflict } from "../errors.ts";

// Input Schema
export const ConfigCreateInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  Name: Schema.optional(Schema.String),
  Labels: Schema.optional(Schema.Record(Schema.String, Schema.String)),
  Data: Schema.optional(Schema.String),
  Templating: Schema.optional(
    Schema.Struct({
      Name: Schema.String,
      Options: Schema.optional(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
}).pipe(T.Http({ method: "POST", path: "/configs/create" }));
export type ConfigCreateInput = typeof ConfigCreateInput.Type;

// Output Schema
export const ConfigCreateOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  Id: Schema.String,
});
export type ConfigCreateOutput = typeof ConfigCreateOutput.Type;

// The operation
/**
 * Create a config
 */
export const ConfigCreate = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ConfigCreateInput,
  outputSchema: ConfigCreateOutput,
  errors: [Conflict] as const,
}));
