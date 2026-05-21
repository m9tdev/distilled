import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { BadRequest, NotFound } from "../errors.ts";
import { SensitiveString } from "../sensitive.ts";

// Input Schema
export const VolumeUpdateInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  name: Schema.String.pipe(T.PathParam()),
  version: Schema.Number,
  Spec: Schema.optional(
    Schema.Struct({
      Group: Schema.optional(Schema.String),
      AccessMode: Schema.optional(
        Schema.Struct({
          Scope: Schema.optional(Schema.Literals(["single", "multi"])),
          Sharing: Schema.optional(
            Schema.Literals(["none", "readonly", "onewriter", "all"]),
          ),
          MountVolume: Schema.optional(Schema.Unknown),
          Secrets: Schema.optional(
            Schema.Array(
              Schema.Struct({
                Key: Schema.optional(Schema.String),
                Secret: Schema.optional(SensitiveString),
              }),
            ),
          ),
          AccessibilityRequirements: Schema.optional(
            Schema.Struct({
              Requisite: Schema.optional(
                Schema.Array(Schema.Record(Schema.String, Schema.String)),
              ),
              Preferred: Schema.optional(
                Schema.Array(Schema.Record(Schema.String, Schema.String)),
              ),
            }),
          ),
          CapacityRange: Schema.optional(
            Schema.Struct({
              RequiredBytes: Schema.optional(Schema.Number),
              LimitBytes: Schema.optional(Schema.Number),
            }),
          ),
          Availability: Schema.optional(
            Schema.Literals(["active", "pause", "drain"]),
          ),
        }),
      ),
    }),
  ),
}).pipe(T.Http({ method: "PUT", path: "/volumes/{name}" }));
export type VolumeUpdateInput = typeof VolumeUpdateInput.Type;

// Output Schema
export const VolumeUpdateOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type VolumeUpdateOutput = typeof VolumeUpdateOutput.Type;

// The operation
/**
 * "Update a volume. Valid only for Swarm cluster volumes"

 *
 * @param name - The name or ID of the volume
 * @param version - The version number of the volume being updated. This is required to
avoid conflicting writes. Found in the volume's `ClusterVolume`
field.

 */
export const VolumeUpdate = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: VolumeUpdateInput,
  outputSchema: VolumeUpdateOutput,
  errors: [BadRequest, NotFound] as const,
}));
