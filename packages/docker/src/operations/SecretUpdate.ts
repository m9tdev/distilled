import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { BadRequest, NotFound } from "../errors.ts";

// Input Schema
export const SecretUpdateInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  version: Schema.Number,
  Name: Schema.optional(Schema.String),
  Labels: Schema.optional(Schema.Record(Schema.String, Schema.String)),
  Data: Schema.optional(Schema.String),
  Driver: Schema.optional(
    Schema.Struct({
      Name: Schema.String,
      Options: Schema.optional(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  Templating: Schema.optional(
    Schema.Struct({
      Name: Schema.String,
      Options: Schema.optional(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
}).pipe(T.Http({ method: "POST", path: "/secrets/{id}/update" }));
export type SecretUpdateInput = typeof SecretUpdateInput.Type;

// Output Schema
export const SecretUpdateOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type SecretUpdateOutput = typeof SecretUpdateOutput.Type;

// The operation
/**
 * Update a Secret
 *
 * @param id - The ID or name of the secret
 * @param version - The version number of the secret object being updated. This is
required to avoid conflicting writes.

 */
export const SecretUpdate = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: SecretUpdateInput,
  outputSchema: SecretUpdateOutput,
  errors: [BadRequest, NotFound] as const,
}));
