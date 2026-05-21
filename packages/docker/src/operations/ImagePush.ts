import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ImagePushInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  name: Schema.String.pipe(T.PathParam()),
  tag: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "POST", path: "/images/{name}/push" }));
export type ImagePushInput = typeof ImagePushInput.Type;

// Output Schema
export const ImagePushOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type ImagePushOutput = typeof ImagePushOutput.Type;

// The operation
/**
 * Push an image
 *
 * Push an image to a registry.
 * If you wish to push an image on to a private registry, that image must
 * already have a tag which references the registry. For example,
 * `registry.example.com/myimage:latest`.
 * The push is cancelled if the HTTP connection is closed.
 *
 * @param name - Image name or ID.
 * @param tag - The tag to associate with the image on the registry.
 * @param X-Registry-Auth - A base64url-encoded auth configuration.

Refer to the [authentication section](#section/Authentication) for
details.

 */
export const ImagePush = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ImagePushInput,
  outputSchema: ImagePushOutput,
  errors: [NotFound] as const,
}));
