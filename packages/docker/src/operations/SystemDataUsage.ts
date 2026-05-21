import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { SensitiveOutputString } from "../sensitive.ts";

// Input Schema
export const SystemDataUsageInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  type: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "GET", path: "/system/df" }));
export type SystemDataUsageInput = typeof SystemDataUsageInput.Type;

// Output Schema
export const SystemDataUsageOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  LayersSize: Schema.optional(Schema.Number),
  Images: Schema.optional(
    Schema.Array(
      Schema.Struct({
        Id: Schema.String,
        ParentId: Schema.String,
        RepoTags: Schema.Array(Schema.String),
        RepoDigests: Schema.Array(Schema.String),
        Created: Schema.Number,
        Size: Schema.Number,
        SharedSize: Schema.Number,
        VirtualSize: Schema.optional(Schema.Number),
        Labels: Schema.Record(Schema.String, Schema.String),
        Containers: Schema.Number,
      }),
    ),
  ),
  Containers: Schema.optional(
    Schema.Array(
      Schema.Struct({
        Id: Schema.optional(Schema.String),
        Names: Schema.optional(Schema.Array(Schema.String)),
        Image: Schema.optional(Schema.String),
        ImageID: Schema.optional(Schema.String),
        Command: Schema.optional(Schema.String),
        Created: Schema.optional(Schema.Number),
        Ports: Schema.optional(
          Schema.Array(
            Schema.Struct({
              IP: Schema.optional(Schema.String),
              PrivatePort: Schema.Number,
              PublicPort: Schema.optional(Schema.Number),
              Type: Schema.Literals(["tcp", "udp", "sctp"]),
            }),
          ),
        ),
        SizeRw: Schema.optional(Schema.Number),
        SizeRootFs: Schema.optional(Schema.Number),
        Labels: Schema.optional(Schema.Record(Schema.String, Schema.String)),
        State: Schema.optional(Schema.String),
        Status: Schema.optional(Schema.String),
        HostConfig: Schema.optional(
          Schema.Struct({
            NetworkMode: Schema.optional(Schema.String),
          }),
        ),
        NetworkSettings: Schema.optional(
          Schema.Struct({
            Networks: Schema.optional(
              Schema.Record(
                Schema.String,
                Schema.Struct({
                  IPAMConfig: Schema.optional(
                    Schema.NullOr(
                      Schema.Struct({
                        IPv4Address: Schema.optional(Schema.String),
                        IPv6Address: Schema.optional(Schema.String),
                        LinkLocalIPs: Schema.optional(
                          Schema.Array(Schema.String),
                        ),
                      }),
                    ),
                  ),
                  Links: Schema.optional(Schema.Array(Schema.String)),
                  MacAddress: Schema.optional(Schema.String),
                  Aliases: Schema.optional(Schema.Array(Schema.String)),
                  NetworkID: Schema.optional(Schema.String),
                  EndpointID: Schema.optional(Schema.String),
                  Gateway: Schema.optional(Schema.String),
                  IPAddress: Schema.optional(Schema.String),
                  IPPrefixLen: Schema.optional(Schema.Number),
                  IPv6Gateway: Schema.optional(Schema.String),
                  GlobalIPv6Address: Schema.optional(Schema.String),
                  GlobalIPv6PrefixLen: Schema.optional(Schema.Number),
                  DriverOpts: Schema.optional(
                    Schema.NullOr(Schema.Record(Schema.String, Schema.String)),
                  ),
                  DNSNames: Schema.optional(Schema.Array(Schema.String)),
                }),
              ),
            ),
          }),
        ),
        Mounts: Schema.optional(
          Schema.Array(
            Schema.Struct({
              Type: Schema.optional(
                Schema.Literals([
                  "bind",
                  "volume",
                  "tmpfs",
                  "npipe",
                  "cluster",
                ]),
              ),
              Name: Schema.optional(Schema.String),
              Source: Schema.optional(Schema.String),
              Destination: Schema.optional(Schema.String),
              Driver: Schema.optional(Schema.String),
              Mode: Schema.optional(Schema.String),
              RW: Schema.optional(Schema.Boolean),
              Propagation: Schema.optional(Schema.String),
            }),
          ),
        ),
      }),
    ),
  ),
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
  BuildCache: Schema.optional(
    Schema.Array(
      Schema.Struct({
        ID: Schema.optional(Schema.String),
        Parent: Schema.optional(Schema.NullOr(Schema.String)),
        Parents: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
        Type: Schema.optional(
          Schema.Literals([
            "internal",
            "frontend",
            "source.local",
            "source.git.checkout",
            "exec.cachemount",
            "regular",
          ]),
        ),
        Description: Schema.optional(Schema.String),
        InUse: Schema.optional(Schema.Boolean),
        Shared: Schema.optional(Schema.Boolean),
        Size: Schema.optional(Schema.Number),
        CreatedAt: Schema.optional(Schema.String),
        LastUsedAt: Schema.optional(Schema.NullOr(Schema.String)),
        UsageCount: Schema.optional(Schema.Number),
      }),
    ),
  ),
});
export type SystemDataUsageOutput = typeof SystemDataUsageOutput.Type;

// The operation
/**
 * Get data usage information
 *
 * @param type - Object types, for which to compute and return data.

 */
export const SystemDataUsage = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: SystemDataUsageInput,
  outputSchema: SystemDataUsageOutput,
}));
