import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { SensitiveOutputString } from "../sensitive.ts";

// Input Schema
export const VolumeListInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  filters: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "GET", path: "/volumes" }));
export type VolumeListInput = typeof VolumeListInput.Type;

// Output Schema
export const VolumeListOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  Volumes: Schema.optional(
    Schema.Array(
      Schema.Struct({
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
                    Scope: Schema.optional(
                      Schema.Literals(["single", "multi"]),
                    ),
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
                          Schema.Array(
                            Schema.Record(Schema.String, Schema.String),
                          ),
                        ),
                        Preferred: Schema.optional(
                          Schema.Array(
                            Schema.Record(Schema.String, Schema.String),
                          ),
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
      }),
    ),
  ),
  Warnings: Schema.optional(Schema.Array(Schema.String)),
});
export type VolumeListOutput = typeof VolumeListOutput.Type;

// The operation
/**
 * List volumes
 *
 * @param filters - JSON encoded value of the filters (a `map[string][]string`) to
process on the volumes list. Available filters:

- `dangling=<boolean>` When set to `true` (or `1`), returns all
   volumes that are not in use by a container. When set to `false`
   (or `0`), only volumes that are in use by one or more
   containers are returned.
- `driver=<volume-driver-name>` Matches volumes based on their driver.
- `label=<key>` or `label=<key>:<value>` Matches volumes based on
   the presence of a `label` alone or a `label` and a value.
- `name=<volume-name>` Matches all or part of a volume name.

 */
export const VolumeList = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: VolumeListInput,
  outputSchema: VolumeListOutput,
}));
