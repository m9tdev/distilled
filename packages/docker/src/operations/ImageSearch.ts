import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const ImageSearchInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  term: Schema.String,
  limit: Schema.optional(Schema.Number),
  filters: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "GET", path: "/images/search" }));
export type ImageSearchInput = typeof ImageSearchInput.Type;

// Output Schema
export const ImageSearchOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Array(
  Schema.Struct({
    description: Schema.optional(Schema.String),
    is_official: Schema.optional(Schema.Boolean),
    is_automated: Schema.optional(Schema.Boolean),
    name: Schema.optional(Schema.String),
    star_count: Schema.optional(Schema.Number),
  }),
);
export type ImageSearchOutput = typeof ImageSearchOutput.Type;

// The operation
/**
 * Search images
 *
 * Search for an image on Docker Hub.
 *
 * @param term - Term to search
 * @param limit - Maximum number of results to return
 * @param filters - A JSON encoded value of the filters (a `map[string][]string`) to process on the images list. Available filters:

- `is-official=(true|false)`
- `stars=<number>` Matches images that has at least 'number' stars.

 */
export const ImageSearch = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ImageSearchInput,
  outputSchema: ImageSearchOutput,
}));
