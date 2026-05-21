import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { BadRequest, NotFound } from "../errors.ts";

// Input Schema
export const ConfigUpdateInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  version: Schema.Number,
  Name: Schema.optional(Schema.String),
  Labels: Schema.optional(Schema.Record(Schema.String, Schema.String)),
  Data: Schema.optional(Schema.String),
  Templating: Schema.optional(
    Schema.Struct({
      Name: Schema.String,
      Options: Schema.optional(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
}).pipe(T.Http({ method: "POST", path: "/configs/{id}/update" }));
export type ConfigUpdateInput = typeof ConfigUpdateInput.Type;

// Output Schema
export const ConfigUpdateOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type ConfigUpdateOutput = typeof ConfigUpdateOutput.Type;

// The operation
/**
 * Update a Config
 *
 * @param id - The ID or name of the config
 * @param version - The version number of the config object being updated. This is
required to avoid conflicting writes.

 */
export const ConfigUpdate = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ConfigUpdateInput,
  outputSchema: ConfigUpdateOutput,
  errors: [BadRequest, NotFound] as const,
}));
