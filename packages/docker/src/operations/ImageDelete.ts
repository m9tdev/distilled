import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound, Conflict } from "../errors.ts";

// Input Schema
export const ImageDeleteInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  name: Schema.String.pipe(T.PathParam()),
  force: Schema.optional(Schema.Boolean),
  noprune: Schema.optional(Schema.Boolean),
}).pipe(T.Http({ method: "DELETE", path: "/images/{name}" }));
export type ImageDeleteInput = typeof ImageDeleteInput.Type;

// Output Schema
export const ImageDeleteOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Array(
  Schema.Struct({
    Untagged: Schema.optional(Schema.String),
    Deleted: Schema.optional(Schema.String),
  }),
);
export type ImageDeleteOutput = typeof ImageDeleteOutput.Type;

// The operation
/**
 * Remove an image
 *
 * Remove an image, along with any untagged parent images that were
 * referenced by that image.
 * Images can't be removed if they have descendant images, are being
 * used by a running container or are being used by a build.
 *
 * @param name - Image name or ID
 * @param force - Remove the image even if it is being used by stopped containers or has other tags
 * @param noprune - Do not delete untagged parent images
 */
export const ImageDelete = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ImageDeleteInput,
  outputSchema: ImageDeleteOutput,
  errors: [NotFound, Conflict] as const,
}));
