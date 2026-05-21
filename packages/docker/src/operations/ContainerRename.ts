import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound, Conflict } from "../errors.ts";

// Input Schema
export const ContainerRenameInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  name: Schema.String,
}).pipe(T.Http({ method: "POST", path: "/containers/{id}/rename" }));
export type ContainerRenameInput = typeof ContainerRenameInput.Type;

// Output Schema
export const ContainerRenameOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type ContainerRenameOutput = typeof ContainerRenameOutput.Type;

// The operation
/**
 * Rename a container
 *
 * @param id - ID or name of the container
 * @param name - New name for the container
 */
export const ContainerRename = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ContainerRenameInput,
  outputSchema: ContainerRenameOutput,
  errors: [NotFound, Conflict] as const,
}));
