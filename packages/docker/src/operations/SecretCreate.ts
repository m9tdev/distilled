import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { Conflict } from "../errors.ts";

// Input Schema
export const SecretCreateInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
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
}).pipe(T.Http({ method: "POST", path: "/secrets/create" }));
export type SecretCreateInput = typeof SecretCreateInput.Type;

// Output Schema
export const SecretCreateOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  Id: Schema.String,
});
export type SecretCreateOutput = typeof SecretCreateOutput.Type;

// The operation
/**
 * Create a secret
 */
export const SecretCreate = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: SecretCreateInput,
  outputSchema: SecretCreateOutput,
  errors: [Conflict] as const,
}));
