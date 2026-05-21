import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const NetworkListInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  filters: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "GET", path: "/networks" }));
export type NetworkListInput = typeof NetworkListInput.Type;

// Output Schema
export const NetworkListOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Array(
  Schema.Struct({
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
  }),
);
export type NetworkListOutput = typeof NetworkListOutput.Type;

// The operation
/**
 * List networks
 *
 * Returns a list of networks. For details on the format, see the
 * [network inspect endpoint](#operation/NetworkInspect).
 * Note that it uses a different, smaller representation of a network than
 * inspecting a single network. For example, the list of containers attached
 * to the network is not propagated in API versions 1.28 and up.
 *
 * @param filters - JSON encoded value of the filters (a `map[string][]string`) to process
on the networks list.

Available filters:

- `dangling=<boolean>` When set to `true` (or `1`), returns all
   networks that are not in use by a container. When set to `false`
   (or `0`), only networks that are in use by one or more
   containers are returned.
- `driver=<driver-name>` Matches a network's driver.
- `id=<network-id>` Matches all or part of a network ID.
- `label=<key>` or `label=<key>=<value>` of a network label.
- `name=<network-name>` Matches all or part of a network name.
- `scope=["swarm"|"global"|"local"]` Filters networks by scope (`swarm`, `global`, or `local`).
- `type=["custom"|"builtin"]` Filters networks by type. The `custom` keyword returns all user-defined networks.

 */
export const NetworkList = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: NetworkListInput,
  outputSchema: NetworkListOutput,
}));
