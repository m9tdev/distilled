import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { SensitiveString, SensitiveOutputString } from "../sensitive.ts";

// Input Schema
export const VolumeCreateInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  Name: Schema.optional(Schema.String),
  Driver: Schema.optional(Schema.String),
  DriverOpts: Schema.optional(Schema.Record(Schema.String, Schema.String)),
  Labels: Schema.optional(Schema.Record(Schema.String, Schema.String)),
  ClusterVolumeSpec: Schema.optional(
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
}).pipe(T.Http({ method: "POST", path: "/volumes/create" }));
export type VolumeCreateInput = typeof VolumeCreateInput.Type;

// Output Schema
export const VolumeCreateOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  Name: Schema.String,
  Driver: Schema.String,
  Mountpoint: Schema.String,
  CreatedAt: Schema.optional(Schema.String),
  Status: Schema.optional(Schema.Record(Schema.String, Schema.Unknown)),
  Labels: Schema.Record(Schema.String, Schema.String),
  Scope: Schema.Literals(["local", "global"]),
  ClusterVolume: Schema.optional(
    Schema.Struct({
      ID: Schema.optional(Schema.String),
      Version: Schema.optional(
        Schema.Struct({
          Index: Schema.optional(Schema.Number),
        }),
      ),
      CreatedAt: Schema.optional(Schema.String),
      UpdatedAt: Schema.optional(Schema.String),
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
                    Secret: Schema.optional(SensitiveOutputString),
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
      Info: Schema.optional(
        Schema.Struct({
          CapacityBytes: Schema.optional(Schema.Number),
          VolumeContext: Schema.optional(
            Schema.Record(Schema.String, Schema.String),
          ),
          VolumeID: Schema.optional(Schema.String),
          AccessibleTopology: Schema.optional(
            Schema.Array(Schema.Record(Schema.String, Schema.String)),
          ),
        }),
      ),
      PublishStatus: Schema.optional(
        Schema.Array(
          Schema.Struct({
            NodeID: Schema.optional(Schema.String),
            State: Schema.optional(
              Schema.Literals([
                "pending-publish",
                "published",
                "pending-node-unpublish",
                "pending-controller-unpublish",
              ]),
            ),
            PublishContext: Schema.optional(
              Schema.Record(Schema.String, Schema.String),
            ),
          }),
        ),
      ),
    }),
  ),
  Options: Schema.Record(Schema.String, Schema.String),
  UsageData: Schema.optional(
    Schema.NullOr(
      Schema.Struct({
        Size: Schema.Number,
        RefCount: Schema.Number,
      }),
    ),
  ),
});
export type VolumeCreateOutput = typeof VolumeCreateOutput.Type;

// The operation
/**
 * Create a volume
 */
export const VolumeCreate = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: VolumeCreateInput,
  outputSchema: VolumeCreateOutput,
}));
