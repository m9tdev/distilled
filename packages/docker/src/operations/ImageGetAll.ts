import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const ImageGetAllInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  names: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "GET", path: "/images/get" }));
export type ImageGetAllInput = typeof ImageGetAllInput.Type;

// Output Schema
export const ImageGetAllOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.String;
export type ImageGetAllOutput = typeof ImageGetAllOutput.Type;

// The operation
/**
 * Export several images
 *
 * Get a tarball containing all images and metadata for several image
 * repositories.
 * For each value of the `names` parameter: if it is a specific name and
 * tag (e.g. `ubuntu:latest`), then only that image (and its parents) are
 * returned; if it is an image ID, similarly only that image (and its parents)
 * are returned and there would be no names referenced in the 'repositories'
 * file for this image ID.
 * For details on the format, see the [export image endpoint](#operation/ImageGet).
 *
 * @param names - Image names to filter by
 */
export const ImageGetAll = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ImageGetAllInput,
  outputSchema: ImageGetAllOutput,
}));
