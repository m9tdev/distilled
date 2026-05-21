import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const ImageLoadInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  quiet: Schema.optional(Schema.Boolean),
}).pipe(T.Http({ method: "POST", path: "/images/load" }));
export type ImageLoadInput = typeof ImageLoadInput.Type;

// Output Schema
export const ImageLoadOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type ImageLoadOutput = typeof ImageLoadOutput.Type;

// The operation
/**
 * Import images
 *
 * Load a set of images and tags into a repository.
 * For details on the format, see the [export image endpoint](#operation/ImageGet).
 *
 * @param quiet - Suppress progress details during load.
 */
export const ImageLoad = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ImageLoadInput,
  outputSchema: ImageLoadOutput,
}));
