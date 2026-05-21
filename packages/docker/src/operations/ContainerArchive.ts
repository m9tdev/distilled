import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { BadRequest, NotFound } from "../errors.ts";

// Input Schema
export const ContainerArchiveInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  path: Schema.String,
}).pipe(T.Http({ method: "GET", path: "/containers/{id}/archive" }));
export type ContainerArchiveInput = typeof ContainerArchiveInput.Type;

// Output Schema
export const ContainerArchiveOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type ContainerArchiveOutput = typeof ContainerArchiveOutput.Type;

// The operation
/**
 * Get an archive of a filesystem resource in a container
 *
 * Get a tar archive of a resource in the filesystem of container id.
 *
 * @param id - ID or name of the container
 * @param path - Resource in the container’s filesystem to archive.
 */
export const ContainerArchive = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ContainerArchiveInput,
  outputSchema: ContainerArchiveOutput,
  errors: [BadRequest, NotFound] as const,
}));
