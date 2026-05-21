import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ContainerUpdateInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  CpuShares: Schema.optional(Schema.Number),
  Memory: Schema.optional(Schema.Number),
  CgroupParent: Schema.optional(Schema.String),
  BlkioWeight: Schema.optional(Schema.Number),
  BlkioWeightDevice: Schema.optional(
    Schema.Array(
      Schema.Struct({
        Path: Schema.optional(Schema.String),
        Weight: Schema.optional(Schema.Number),
      }),
    ),
  ),
  BlkioDeviceReadBps: Schema.optional(
    Schema.Array(
      Schema.Struct({
        Path: Schema.optional(Schema.String),
        Rate: Schema.optional(Schema.Number),
      }),
    ),
  ),
  BlkioDeviceWriteBps: Schema.optional(
    Schema.Array(
      Schema.Struct({
        Path: Schema.optional(Schema.String),
        Rate: Schema.optional(Schema.Number),
      }),
    ),
  ),
  BlkioDeviceReadIOps: Schema.optional(
    Schema.Array(
      Schema.Struct({
        Path: Schema.optional(Schema.String),
        Rate: Schema.optional(Schema.Number),
      }),
    ),
  ),
  BlkioDeviceWriteIOps: Schema.optional(
    Schema.Array(
      Schema.Struct({
        Path: Schema.optional(Schema.String),
        Rate: Schema.optional(Schema.Number),
      }),
    ),
  ),
  CpuPeriod: Schema.optional(Schema.Number),
  CpuQuota: Schema.optional(Schema.Number),
  CpuRealtimePeriod: Schema.optional(Schema.Number),
  CpuRealtimeRuntime: Schema.optional(Schema.Number),
  CpusetCpus: Schema.optional(Schema.String),
  CpusetMems: Schema.optional(Schema.String),
  Devices: Schema.optional(
    Schema.Array(
      Schema.Struct({
        PathOnHost: Schema.optional(Schema.String),
        PathInContainer: Schema.optional(Schema.String),
        CgroupPermissions: Schema.optional(Schema.String),
      }),
    ),
  ),
  DeviceCgroupRules: Schema.optional(Schema.Array(Schema.String)),
  DeviceRequests: Schema.optional(
    Schema.Array(
      Schema.Struct({
        Driver: Schema.optional(Schema.String),
        Count: Schema.optional(Schema.Number),
        DeviceIDs: Schema.optional(Schema.Array(Schema.String)),
        Capabilities: Schema.optional(
          Schema.Array(Schema.Array(Schema.String)),
        ),
        Options: Schema.optional(Schema.Record(Schema.String, Schema.String)),
      }),
    ),
  ),
  KernelMemoryTCP: Schema.optional(Schema.Number),
  MemoryReservation: Schema.optional(Schema.Number),
  MemorySwap: Schema.optional(Schema.Number),
  MemorySwappiness: Schema.optional(Schema.Number),
  NanoCpus: Schema.optional(Schema.Number),
  OomKillDisable: Schema.optional(Schema.Boolean),
  Init: Schema.optional(Schema.NullOr(Schema.Boolean)),
  PidsLimit: Schema.optional(Schema.NullOr(Schema.Number)),
  Ulimits: Schema.optional(
    Schema.Array(
      Schema.Struct({
        Name: Schema.optional(Schema.String),
        Soft: Schema.optional(Schema.Number),
        Hard: Schema.optional(Schema.Number),
      }),
    ),
  ),
  CpuCount: Schema.optional(Schema.Number),
  CpuPercent: Schema.optional(Schema.Number),
  IOMaximumIOps: Schema.optional(Schema.Number),
  IOMaximumBandwidth: Schema.optional(Schema.Number),
  RestartPolicy: Schema.optional(
    Schema.Struct({
      Name: Schema.optional(
        Schema.Literals(["", "no", "always", "unless-stopped", "on-failure"]),
      ),
      MaximumRetryCount: Schema.optional(Schema.Number),
    }),
  ),
}).pipe(T.Http({ method: "POST", path: "/containers/{id}/update" }));
export type ContainerUpdateInput = typeof ContainerUpdateInput.Type;

// Output Schema
export const ContainerUpdateOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  Warnings: Schema.optional(Schema.Array(Schema.String)),
});
export type ContainerUpdateOutput = typeof ContainerUpdateOutput.Type;

// The operation
/**
 * Update a container
 *
 * Change various configuration options of a container without having to
 * recreate it.
 *
 * @param id - ID or name of the container
 */
export const ContainerUpdate = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ContainerUpdateInput,
  outputSchema: ContainerUpdateOutput,
  errors: [NotFound] as const,
}));
