import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { BadRequest, Forbidden, NotFound } from "../errors.ts";

// Input Schema
export const NetworkConnectInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  Container: Schema.optional(Schema.String),
  EndpointConfig: Schema.optional(
    Schema.Struct({
      IPAMConfig: Schema.optional(
        Schema.NullOr(
          Schema.Struct({
            IPv4Address: Schema.optional(Schema.String),
            IPv6Address: Schema.optional(Schema.String),
            LinkLocalIPs: Schema.optional(Schema.Array(Schema.String)),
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
}).pipe(T.Http({ method: "POST", path: "/networks/{id}/connect" }));
export type NetworkConnectInput = typeof NetworkConnectInput.Type;

// Output Schema
export const NetworkConnectOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type NetworkConnectOutput = typeof NetworkConnectOutput.Type;

// The operation
/**
 * Connect a container to a network
 *
 * The network must be either a local-scoped network or a swarm-scoped network with the `attachable` option set. A network cannot be re-attached to a running container
 *
 * @param id - Network ID or name
 * @param Container - The ID or name of the container to connect to the network.
 */
export const NetworkConnect = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: NetworkConnectInput,
  outputSchema: NetworkConnectOutput,
  errors: [BadRequest, Forbidden, NotFound] as const,
}));
