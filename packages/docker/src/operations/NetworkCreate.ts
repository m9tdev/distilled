import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { BadRequest, Forbidden, NotFound } from "../errors.ts";

// Input Schema
export const NetworkCreateInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  Name: Schema.String,
  CheckDuplicate: Schema.optional(Schema.Boolean),
  Driver: Schema.optional(Schema.String),
  Internal: Schema.optional(Schema.Boolean),
  Attachable: Schema.optional(Schema.Boolean),
  Ingress: Schema.optional(Schema.Boolean),
  IPAM: Schema.optional(
    Schema.Struct({
      Driver: Schema.optional(Schema.String),
      Config: Schema.optional(
        Schema.Array(
          Schema.Struct({
            Subnet: Schema.optional(Schema.String),
            IPRange: Schema.optional(Schema.String),
            Gateway: Schema.optional(Schema.String),
            AuxiliaryAddresses: Schema.optional(
              Schema.Record(Schema.String, Schema.String),
            ),
          }),
        ),
      ),
      Options: Schema.optional(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  EnableIPv6: Schema.optional(Schema.Boolean),
  Options: Schema.optional(Schema.Record(Schema.String, Schema.String)),
  Labels: Schema.optional(Schema.Record(Schema.String, Schema.String)),
}).pipe(T.Http({ method: "POST", path: "/networks/create" }));
export type NetworkCreateInput = typeof NetworkCreateInput.Type;

// Output Schema
export const NetworkCreateOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  Id: Schema.optional(Schema.String),
  Warning: Schema.optional(Schema.String),
});
export type NetworkCreateOutput = typeof NetworkCreateOutput.Type;

// The operation
/**
 * Create a network
 * @param Name - The network's name.
 * @param CheckDuplicate - Deprecated: CheckDuplicate is now always enabled.

 * @param Driver - Name of the network driver plugin to use.
 * @param Internal - Restrict external access to the network.
 * @param Attachable - Globally scoped network is manually attachable by regular
containers from workers in swarm mode.

 * @param Ingress - Ingress network is the network which provides the routing-mesh
in swarm mode.

 * @param IPAM - Optional custom IP scheme for the network.
 * @param EnableIPv6 - Enable IPv6 on the network.
 * @param Options - Network specific options to be used by the drivers.
 * @param Labels - User-defined key/value metadata.
 */
export const NetworkCreate = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: NetworkCreateInput,
  outputSchema: NetworkCreateOutput,
  errors: [BadRequest, Forbidden, NotFound] as const,
}));
