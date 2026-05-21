import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { BadRequest, Forbidden, NotFound } from "../errors.ts";

// Input Schema
export const PutContainerArchiveInput =
  /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
    id: Schema.String.pipe(T.PathParam()),
    path: Schema.String,
    noOverwriteDirNonDir: Schema.optional(Schema.String),
    copyUIDGID: Schema.optional(Schema.String),
  }).pipe(T.Http({ method: "PUT", path: "/containers/{id}/archive" }));
export type PutContainerArchiveInput = typeof PutContainerArchiveInput.Type;

// Output Schema
export const PutContainerArchiveOutput =
  /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type PutContainerArchiveOutput = typeof PutContainerArchiveOutput.Type;

// The operation
/**
 * Extract an archive of files or folders to a directory in a container
 *
 * Upload a tar archive to be extracted to a path in the filesystem of container id.
 * `path` parameter is asserted to be a directory. If it exists as a file, 400 error
 * will be returned with message "not a directory".
 *
 * @param id - ID or name of the container
 * @param path - Path to a directory in the container to extract the archive’s contents into. 
 * @param noOverwriteDirNonDir - If `1`, `true`, or `True` then it will be an error if unpacking the
given content would cause an existing directory to be replaced with
a non-directory and vice versa.

 * @param copyUIDGID - If `1`, `true`, then it will copy UID/GID maps to the dest file or
dir

 */
export const PutContainerArchive = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: PutContainerArchiveInput,
  outputSchema: PutContainerArchiveOutput,
  errors: [BadRequest, Forbidden, NotFound] as const,
}));
