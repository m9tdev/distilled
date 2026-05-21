import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { BadRequest } from "../errors.ts";

// Input Schema
export const SwarmUpdateInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  version: Schema.Number,
  rotateWorkerToken: Schema.optional(Schema.Boolean),
  rotateManagerToken: Schema.optional(Schema.Boolean),
  rotateManagerUnlockKey: Schema.optional(Schema.Boolean),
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
          Options: Schema.optional(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    }),
  ),
}).pipe(T.Http({ method: "POST", path: "/swarm/update" }));
export type SwarmUpdateInput = typeof SwarmUpdateInput.Type;

// Output Schema
export const SwarmUpdateOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type SwarmUpdateOutput = typeof SwarmUpdateOutput.Type;

// The operation
/**
 * Update a swarm
 *
 * @param version - The version number of the swarm object being updated. This is
required to avoid conflicting writes.

 * @param rotateWorkerToken - Rotate the worker join token.
 * @param rotateManagerToken - Rotate the manager join token.
 * @param rotateManagerUnlockKey - Rotate the manager unlock key.
 */
export const SwarmUpdate = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: SwarmUpdateInput,
  outputSchema: SwarmUpdateOutput,
  errors: [BadRequest] as const,
}));
