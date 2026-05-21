import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ImageHistoryInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  name: Schema.String.pipe(T.PathParam()),
}).pipe(T.Http({ method: "GET", path: "/images/{name}/history" }));
export type ImageHistoryInput = typeof ImageHistoryInput.Type;

// Output Schema
export const ImageHistoryOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Array(
  Schema.Struct({
    Id: Schema.String,
    Created: Schema.Number,
    CreatedBy: Schema.String,
    Tags: Schema.Array(Schema.String),
    Size: Schema.Number,
    Comment: Schema.String,
  }),
);
export type ImageHistoryOutput = typeof ImageHistoryOutput.Type;

// The operation
/**
 * Get the history of an image
 *
 * Return parent layers of an image.
 *
 * @param name - Image name or ID
 */
export const ImageHistory = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ImageHistoryInput,
  outputSchema: ImageHistoryOutput,
  errors: [NotFound] as const,
}));
