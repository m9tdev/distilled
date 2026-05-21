import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ContainerChangesInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
}).pipe(T.Http({ method: "GET", path: "/containers/{id}/changes" }));
export type ContainerChangesInput = typeof ContainerChangesInput.Type;

// Output Schema
export const ContainerChangesOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Array(
  Schema.Struct({
    Path: Schema.String,
    Kind: Schema.Literals([0, 1, 2]),
  }),
);
export type ContainerChangesOutput = typeof ContainerChangesOutput.Type;

// The operation
/**
 * Get changes on a container’s filesystem
 *
 * Returns which files in a container's filesystem have been added, deleted,
 * or modified. The `Kind` of modification can be one of:
 * - `0`: Modified ("C")
 * - `1`: Added ("A")
 * - `2`: Deleted ("D")
 *
 * @param id - ID or name of the container
 */
export const ContainerChanges = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ContainerChangesInput,
  outputSchema: ContainerChangesOutput,
  errors: [NotFound] as const,
}));
