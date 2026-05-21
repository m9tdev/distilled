import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const SwarmInspectInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct(
  {},
).pipe(T.Http({ method: "GET", path: "/swarm" }));
export type SwarmInspectInput = typeof SwarmInspectInput.Type;

// Output Schema
export const SwarmInspectOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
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
  TLSInfo: Schema.optional(
    Schema.Struct({
      TrustRoot: Schema.optional(Schema.String),
      CertIssuerSubject: Schema.optional(Schema.String),
      CertIssuerPublicKey: Schema.optional(Schema.String),
    }),
  ),
  RootRotationInProgress: Schema.optional(Schema.Boolean),
  DataPathPort: Schema.optional(Schema.Number),
  DefaultAddrPool: Schema.optional(Schema.Array(Schema.String)),
  SubnetSize: Schema.optional(Schema.Number),
  JoinTokens: Schema.optional(
    Schema.Struct({
      Worker: Schema.optional(Schema.String),
      Manager: Schema.optional(Schema.String),
    }),
  ),
});
export type SwarmInspectOutput = typeof SwarmInspectOutput.Type;

// The operation
/**
 * Inspect swarm
 */
export const SwarmInspect = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: SwarmInspectInput,
  outputSchema: SwarmInspectOutput,
  errors: [NotFound] as const,
}));
