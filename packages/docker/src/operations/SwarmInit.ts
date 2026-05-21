import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { BadRequest } from "../errors.ts";

// Input Schema
export const SwarmInitInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  ListenAddr: Schema.optional(Schema.String),
  AdvertiseAddr: Schema.optional(Schema.String),
  DataPathAddr: Schema.optional(Schema.String),
  DataPathPort: Schema.optional(Schema.Number),
  DefaultAddrPool: Schema.optional(Schema.Array(Schema.String)),
  ForceNewCluster: Schema.optional(Schema.Boolean),
  SubnetSize: Schema.optional(Schema.Number),
  Spec: Schema.optional(
    Schema.Struct({
      Name: Schema.optional(Schema.String),
      Labels: Schema.optional(Schema.Record(Schema.String, Schema.String)),
      Orchestration: Schema.optional(
        Schema.NullOr(
          Schema.Struct({
            TaskHistoryRetentionLimit: Schema.optional(Schema.Number),
          }),
        ),
      ),
      Raft: Schema.optional(
        Schema.Struct({
          SnapshotInterval: Schema.optional(Schema.Number),
          KeepOldSnapshots: Schema.optional(Schema.Number),
          LogEntriesForSlowFollowers: Schema.optional(Schema.Number),
          ElectionTick: Schema.optional(Schema.Number),
          HeartbeatTick: Schema.optional(Schema.Number),
        }),
      ),
      Dispatcher: Schema.optional(
        Schema.NullOr(
          Schema.Struct({
            HeartbeatPeriod: Schema.optional(Schema.Number),
          }),
        ),
      ),
      CAConfig: Schema.optional(
        Schema.NullOr(
          Schema.Struct({
            NodeCertExpiry: Schema.optional(Schema.Number),
            ExternalCAs: Schema.optional(
              Schema.Array(
                Schema.Struct({
                  Protocol: Schema.optional(Schema.Literals(["cfssl"])),
                  URL: Schema.optional(Schema.String),
                  Options: Schema.optional(
                    Schema.Record(Schema.String, Schema.String),
                  ),
                  CACert: Schema.optional(Schema.String),
                }),
              ),
            ),
            SigningCACert: Schema.optional(Schema.String),
            SigningCAKey: Schema.optional(Schema.String),
            ForceRotate: Schema.optional(Schema.Number),
          }),
        ),
      ),
      EncryptionConfig: Schema.optional(
        Schema.Struct({
          AutoLockManagers: Schema.optional(Schema.Boolean),
        }),
      ),
      TaskDefaults: Schema.optional(
        Schema.Struct({
          LogDriver: Schema.optional(
            Schema.Struct({
              Name: Schema.optional(Schema.String),
              Options: Schema.optional(
                Schema.Record(Schema.String, Schema.String),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
}).pipe(T.Http({ method: "POST", path: "/swarm/init" }));
export type SwarmInitInput = typeof SwarmInitInput.Type;

// Output Schema
export const SwarmInitOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.String;
export type SwarmInitOutput = typeof SwarmInitOutput.Type;

// The operation
/**
 * Initialize a new swarm
 * @param ListenAddr - Listen address used for inter-manager communication, as well
as determining the networking interface used for the VXLAN
Tunnel Endpoint (VTEP). This can either be an address/port
combination in the form `192.168.1.1:4567`, or an interface
followed by a port number, like `eth0:4567`. If the port number
is omitted, the default swarm listening port is used.

 * @param AdvertiseAddr - Externally reachable address advertised to other nodes. This
can either be an address/port combination in the form
`192.168.1.1:4567`, or an interface followed by a port number,
like `eth0:4567`. If the port number is omitted, the port
number from the listen address is used. If `AdvertiseAddr` is
not specified, it will be automatically detected when possible.

 * @param DataPathAddr - Address or interface to use for data path traffic (format:
`<ip|interface>`), for example,  `192.168.1.1`, or an interface,
like `eth0`. If `DataPathAddr` is unspecified, the same address
as `AdvertiseAddr` is used.

The `DataPathAddr` specifies the address that global scope
network drivers will publish towards other  nodes in order to
reach the containers running on this node. Using this parameter
it is possible to separate the container data traffic from the
management traffic of the cluster.

 * @param DataPathPort - DataPathPort specifies the data path port number for data traffic.
Acceptable port range is 1024 to 49151.
if no port is set or is set to 0, default port 4789 will be used.

 * @param DefaultAddrPool - Default Address Pool specifies default subnet pools for global
scope networks.

 * @param ForceNewCluster - Force creation of a new swarm.
 * @param SubnetSize - SubnetSize specifies the subnet size of the networks created
from the default subnet pool.

 */
export const SwarmInit = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: SwarmInitInput,
  outputSchema: SwarmInitOutput,
  errors: [BadRequest] as const,
}));
