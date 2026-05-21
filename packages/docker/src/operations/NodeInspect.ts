import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const NodeInspectInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
}).pipe(T.Http({ method: "GET", path: "/nodes/{id}" }));
export type NodeInspectInput = typeof NodeInspectInput.Type;

// Output Schema
export const NodeInspectOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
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
          Labels: Schema.optional(Schema.Record(Schema.String, Schema.String)),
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
});
export type NodeInspectOutput = typeof NodeInspectOutput.Type;

// The operation
/**
 * Inspect a node
 *
 * @param id - The ID or name of the node
 */
export const NodeInspect = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: NodeInspectInput,
  outputSchema: NodeInspectOutput,
  errors: [NotFound] as const,
}));
