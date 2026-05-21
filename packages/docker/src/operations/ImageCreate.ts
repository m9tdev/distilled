import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ImageCreateInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  fromImage: Schema.optional(Schema.String),
  fromSrc: Schema.optional(Schema.String),
  repo: Schema.optional(Schema.String),
  tag: Schema.optional(Schema.String),
  message: Schema.optional(Schema.String),
  changes: Schema.optional(Schema.String),
  platform: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "POST", path: "/images/create" }));
export type ImageCreateInput = typeof ImageCreateInput.Type;

// Output Schema
export const ImageCreateOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type ImageCreateOutput = typeof ImageCreateOutput.Type;

// The operation
/**
 * Create an image
 *
 * Pull or import an image.
 *
 * @param fromImage - Name of the image to pull. The name may include a tag or digest. This parameter may only be used when pulling an image. The pull is cancelled if the HTTP connection is closed.
 * @param fromSrc - Source to import. The value may be a URL from which the image can be retrieved or `-` to read the image from the request body. This parameter may only be used when importing an image.
 * @param repo - Repository name given to an image when it is imported. The repo may include a tag. This parameter may only be used when importing an image.
 * @param tag - Tag or digest. If empty when pulling an image, this causes all tags for the given image to be pulled.
 * @param message - Set commit message for imported image.
 * @param X-Registry-Auth - A base64url-encoded auth configuration.

Refer to the [authentication section](#section/Authentication) for
details.

 * @param changes - Apply `Dockerfile` instructions to the image that is created,
for example: `changes=ENV DEBUG=true`.
Note that `ENV DEBUG=true` should be URI component encoded.

Supported `Dockerfile` instructions:
`CMD`|`ENTRYPOINT`|`ENV`|`EXPOSE`|`ONBUILD`|`USER`|`VOLUME`|`WORKDIR`

 * @param platform - Platform in the format os[/arch[/variant]].

When used in combination with the `fromImage` option, the daemon checks
if the given image is present in the local image cache with the given
OS and Architecture, and otherwise attempts to pull the image. If the
option is not set, the host's native OS and Architecture are used.
If the given image does not exist in the local image cache, the daemon
attempts to pull the image with the host's native OS and Architecture.
If the given image does exists in the local image cache, but its OS or
architecture does not match, a warning is produced.

When used with the `fromSrc` option to import an image from an archive,
this option sets the platform information for the imported image. If
the option is not set, the host's native OS and Architecture are used
for the imported image.

 */
export const ImageCreate = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ImageCreateInput,
  outputSchema: ImageCreateOutput,
  errors: [NotFound] as const,
}));
