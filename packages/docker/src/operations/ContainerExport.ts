import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ContainerExportInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
}).pipe(T.Http({ method: "GET", path: "/containers/{id}/export" }));
export type ContainerExportInput = typeof ContainerExportInput.Type;

// Output Schema
export const ContainerExportOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type ContainerExportOutput = typeof ContainerExportOutput.Type;

// The operation
/**
 * Export a container
 *
 * Export the contents of a container as a tarball.
 *
 * @param id - ID or name of the container
 */
export const ContainerExport = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ContainerExportInput,
  outputSchema: ContainerExportOutput,
  errors: [NotFound] as const,
}));
