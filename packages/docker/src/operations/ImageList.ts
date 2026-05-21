import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const ImageListInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  all: Schema.optional(Schema.Boolean),
  filters: Schema.optional(Schema.String),
  "shared-size": Schema.optional(Schema.Boolean),
  digests: Schema.optional(Schema.Boolean),
}).pipe(T.Http({ method: "GET", path: "/images/json" }));
export type ImageListInput = typeof ImageListInput.Type;

// Output Schema
export const ImageListOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Array(
  Schema.Struct({
    Id: Schema.String,
    ParentId: Schema.String,
    RepoTags: Schema.Array(Schema.String),
    RepoDigests: Schema.Array(Schema.String),
    Created: Schema.Number,
    Size: Schema.Number,
    SharedSize: Schema.Number,
    VirtualSize: Schema.optional(Schema.Number),
    Labels: Schema.Record(Schema.String, Schema.String),
    Containers: Schema.Number,
  }),
);
export type ImageListOutput = typeof ImageListOutput.Type;

// The operation
/**
 * List Images
 *
 * Returns a list of images on the server. Note that it uses a different, smaller representation of an image than inspecting a single image.
 *
 * @param all - Show all images. Only images from a final layer (no children) are shown by default.
 * @param filters - A JSON encoded value of the filters (a `map[string][]string`) to
process on the images list.

Available filters:

- `before`=(`<image-name>[:<tag>]`,  `<image id>` or `<image@digest>`)
- `dangling=true`
- `label=key` or `label="key=value"` of an image label
- `reference`=(`<image-name>[:<tag>]`)
- `since`=(`<image-name>[:<tag>]`,  `<image id>` or `<image@digest>`)
- `until=<timestamp>`

 * @param shared-size - Compute and show shared size as a `SharedSize` field on each image.
 * @param digests - Show digest information as a `RepoDigests` field on each image.
 */
export const ImageList = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ImageListInput,
  outputSchema: ImageListOutput,
}));
