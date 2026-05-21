import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ConfigInspectInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
}).pipe(T.Http({ method: "GET", path: "/configs/{id}" }));
export type ConfigInspectInput = typeof ConfigInspectInput.Type;

// Output Schema
export const ConfigInspectOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  ID: Schema.optional(Schema.String),
  Version: Schema.optional(
    Schema.Struct({
      Index: Schema.optional(Schema.Number),
    }),
  ),
  CreatedAt: Schema.optional(Schema.String),
  UpdatedAt: Schema.optional(Schema.String),
  Spec: Schema.optional(
    Schema.Struct({
      Name: Schema.optional(Schema.String),
      Labels: Schema.optional(Schema.Record(Schema.String, Schema.String)),
      Data: Schema.optional(Schema.String),
      Templating: Schema.optional(
        Schema.Struct({
          Name: Schema.String,
          Options: Schema.optional(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    }),
  ),
});
export type ConfigInspectOutput = typeof ConfigInspectOutput.Type;

// The operation
/**
 * Inspect a config
 *
 * @param id - ID of the config
 */
export const ConfigInspect = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ConfigInspectInput,
  outputSchema: ConfigInspectOutput,
  errors: [NotFound] as const,
}));
