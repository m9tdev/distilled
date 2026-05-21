import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { BadRequest } from "../errors.ts";

// Input Schema
export const SwarmJoinInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  ListenAddr: Schema.optional(Schema.String),
  AdvertiseAddr: Schema.optional(Schema.String),
  DataPathAddr: Schema.optional(Schema.String),
  RemoteAddrs: Schema.optional(Schema.Array(Schema.String)),
  JoinToken: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "POST", path: "/swarm/join" }));
export type SwarmJoinInput = typeof SwarmJoinInput.Type;

// Output Schema
export const SwarmJoinOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type SwarmJoinOutput = typeof SwarmJoinOutput.Type;

// The operation
/**
 * Join an existing swarm
 * @param ListenAddr - Listen address used for inter-manager communication if the node
gets promoted to manager, as well as determining the networking
interface used for the VXLAN Tunnel Endpoint (VTEP).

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
network drivers will publish towards other nodes in order to
reach the containers running on this node. Using this parameter
it is possible to separate the container data traffic from the
management traffic of the cluster.

 * @param RemoteAddrs - Addresses of manager nodes already participating in the swarm.

 * @param JoinToken - Secret token for joining this swarm.
 */
export const SwarmJoin = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: SwarmJoinInput,
  outputSchema: SwarmJoinOutput,
  errors: [BadRequest] as const,
}));
