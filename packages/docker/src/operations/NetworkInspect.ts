import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const NetworkInspectInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  verbose: Schema.optional(Schema.Boolean),
  scope: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "GET", path: "/networks/{id}" }));
export type NetworkInspectInput = typeof NetworkInspectInput.Type;

// Output Schema
export const NetworkInspectOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  Name: Schema.optional(Schema.String),
  Id: Schema.optional(Schema.String),
  Created: Schema.optional(Schema.String),
  Scope: Schema.optional(Schema.String),
  Driver: Schema.optional(Schema.String),
  EnableIPv6: Schema.optional(Schema.Boolean),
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
  Internal: Schema.optional(Schema.Boolean),
  Attachable: Schema.optional(Schema.Boolean),
  Ingress: Schema.optional(Schema.Boolean),
  Containers: Schema.optional(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        Name: Schema.optional(Schema.String),
        EndpointID: Schema.optional(Schema.String),
        MacAddress: Schema.optional(Schema.String),
        IPv4Address: Schema.optional(Schema.String),
        IPv6Address: Schema.optional(Schema.String),
      }),
    ),
  ),
  Options: Schema.optional(Schema.Record(Schema.String, Schema.String)),
  Labels: Schema.optional(Schema.Record(Schema.String, Schema.String)),
});
export type NetworkInspectOutput = typeof NetworkInspectOutput.Type;

// The operation
/**
 * Inspect a network
 *
 * @param id - Network ID or name
 * @param verbose - Detailed inspect output for troubleshooting
 * @param scope - Filter the network by scope (swarm, global, or local)
 */
export const NetworkInspect = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: NetworkInspectInput,
  outputSchema: NetworkInspectOutput,
  errors: [NotFound] as const,
}));
