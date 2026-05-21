import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const ConfigListInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  filters: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "GET", path: "/configs" }));
export type ConfigListInput = typeof ConfigListInput.Type;

// Output Schema
export const ConfigListOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Array(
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
export type ConfigListOutput = typeof ConfigListOutput.Type;

// The operation
/**
 * List configs
 *
 * @param filters - A JSON encoded value of the filters (a `map[string][]string`) to
process on the configs list.

Available filters:

- `id=<config id>`
- `label=<key> or label=<key>=value`
- `name=<config name>`
- `names=<config name>`

 */
export const ConfigList = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ConfigListInput,
  outputSchema: ConfigListOutput,
}));
