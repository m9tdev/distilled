import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const SecretListInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  filters: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "GET", path: "/secrets" }));
export type SecretListInput = typeof SecretListInput.Type;

// Output Schema
export const SecretListOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Array(
  Schema.Struct({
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
            Options: Schema.optional(
              Schema.Record(Schema.String, Schema.String),
            ),
          }),
        ),
        Templating: Schema.optional(
          Schema.Struct({
            Name: Schema.String,
            Options: Schema.optional(
              Schema.Record(Schema.String, Schema.String),
            ),
          }),
        ),
      }),
    ),
  }),
);
export type SecretListOutput = typeof SecretListOutput.Type;

// The operation
/**
 * List secrets
 *
 * @param filters - A JSON encoded value of the filters (a `map[string][]string`) to
process on the secrets list.

Available filters:

- `id=<secret id>`
- `label=<key> or label=<key>=value`
- `name=<secret name>`
- `names=<secret name>`

 */
export const SecretList = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: SecretListInput,
  outputSchema: SecretListOutput,
}));
