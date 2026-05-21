import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { BadRequest, NotFound, Conflict } from "../errors.ts";

// Input Schema
export const ImageTagInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  name: Schema.String.pipe(T.PathParam()),
  repo: Schema.optional(Schema.String),
  tag: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "POST", path: "/images/{name}/tag" }));
export type ImageTagInput = typeof ImageTagInput.Type;

// Output Schema
export const ImageTagOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type ImageTagOutput = typeof ImageTagOutput.Type;

// The operation
/**
 * Tag an image
 *
 * Tag an image so that it becomes part of a repository.
 *
 * @param name - Image name or ID to tag.
 * @param repo - The repository to tag in. For example, `someuser/someimage`.
 * @param tag - The name of the new tag.
 */
export const ImageTag = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ImageTagInput,
  outputSchema: ImageTagOutput,
  errors: [BadRequest, NotFound, Conflict] as const,
}));
