import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const SecretInspectInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
}).pipe(T.Http({ method: "GET", path: "/secrets/{id}" }));
export type SecretInspectInput = typeof SecretInspectInput.Type;

// Output Schema
export const SecretInspectOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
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
    }),
  ),
});
export type SecretInspectOutput = typeof SecretInspectOutput.Type;

// The operation
/**
 * Inspect a secret
 *
 * @param id - ID of the secret
 */
export const SecretInspect = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: SecretInspectInput,
  outputSchema: SecretInspectOutput,
  errors: [NotFound] as const,
}));
