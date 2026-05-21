import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const NodeListInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  filters: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "GET", path: "/nodes" }));
export type NodeListInput = typeof NodeListInput.Type;

// Output Schema
export const NodeListOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Array(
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
        Name: Schema.optional(Schema.String),
        Labels: Schema.optional(Schema.Record(Schema.String, Schema.String)),
        Role: Schema.optional(Schema.Literals(["worker", "manager"])),
        Availability: Schema.optional(
          Schema.Literals(["active", "pause", "drain"]),
        ),
      }),
    ),
    Description: Schema.optional(
      Schema.Struct({
        Hostname: Schema.optional(Schema.String),
        Platform: Schema.optional(
          Schema.Struct({
            Architecture: Schema.optional(Schema.String),
            OS: Schema.optional(Schema.String),
          }),
        ),
        Resources: Schema.optional(
          Schema.Struct({
            NanoCPUs: Schema.optional(Schema.Number),
            MemoryBytes: Schema.optional(Schema.Number),
            GenericResources: Schema.optional(
              Schema.Array(
                Schema.Struct({
                  NamedResourceSpec: Schema.optional(
                    Schema.Struct({
                      Kind: Schema.optional(Schema.String),
                      Value: Schema.optional(Schema.String),
                    }),
                  ),
                  DiscreteResourceSpec: Schema.optional(
                    Schema.Struct({
                      Kind: Schema.optional(Schema.String),
                      Value: Schema.optional(Schema.Number),
                    }),
                  ),
                }),
              ),
            ),
          }),
        ),
        Engine: Schema.optional(
          Schema.Struct({
            EngineVersion: Schema.optional(Schema.String),
            Labels: Schema.optional(
              Schema.Record(Schema.String, Schema.String),
            ),
            Plugins: Schema.optional(
              Schema.Array(
                Schema.Struct({
                  Type: Schema.optional(Schema.String),
                  Name: Schema.optional(Schema.String),
                }),
              ),
            ),
          }),
        ),
        TLSInfo: Schema.optional(
          Schema.Struct({
            TrustRoot: Schema.optional(Schema.String),
            CertIssuerSubject: Schema.optional(Schema.String),
            CertIssuerPublicKey: Schema.optional(Schema.String),
          }),
        ),
      }),
    ),
    Status: Schema.optional(
      Schema.Struct({
        State: Schema.optional(
          Schema.Literals(["unknown", "down", "ready", "disconnected"]),
        ),
        Message: Schema.optional(Schema.String),
        Addr: Schema.optional(Schema.String),
      }),
    ),
    ManagerStatus: Schema.optional(
      Schema.NullOr(
        Schema.Struct({
          Leader: Schema.optional(Schema.Boolean),
          Reachability: Schema.optional(
            Schema.Literals(["unknown", "unreachable", "reachable"]),
          ),
          Addr: Schema.optional(Schema.String),
        }),
      ),
    ),
  }),
);
export type NodeListOutput = typeof NodeListOutput.Type;

// The operation
/**
 * List nodes
 *
 * @param filters - Filters to process on the nodes list, encoded as JSON (a `map[string][]string`).

Available filters:
- `id=<node id>`
- `label=<engine label>`
- `membership=`(`accepted`|`pending`)`
- `name=<node name>`
- `node.label=<node label>`
- `role=`(`manager`|`worker`)`

 */
export const NodeList = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: NodeListInput,
  outputSchema: NodeListOutput,
}));
