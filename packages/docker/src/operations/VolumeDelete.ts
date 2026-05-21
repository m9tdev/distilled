import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound, Conflict } from "../errors.ts";

// Input Schema
export const VolumeDeleteInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  name: Schema.String.pipe(T.PathParam()),
  force: Schema.optional(Schema.Boolean),
}).pipe(T.Http({ method: "DELETE", path: "/volumes/{name}" }));
export type VolumeDeleteInput = typeof VolumeDeleteInput.Type;

// Output Schema
export const VolumeDeleteOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type VolumeDeleteOutput = typeof VolumeDeleteOutput.Type;

// The operation
/**
 * Remove a volume
 *
 * Instruct the driver to remove the volume.
 *
 * @param name - Volume name or ID
 * @param force - Force the removal of the volume
 */
export const VolumeDelete = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: VolumeDeleteInput,
  outputSchema: VolumeDeleteOutput,
  errors: [NotFound, Conflict] as const,
}));
