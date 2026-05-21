import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ExecInspectInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
}).pipe(T.Http({ method: "GET", path: "/exec/{id}/json" }));
export type ExecInspectInput = typeof ExecInspectInput.Type;

// Output Schema
export const ExecInspectOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  CanRemove: Schema.optional(Schema.Boolean),
  DetachKeys: Schema.optional(Schema.String),
  ID: Schema.optional(Schema.String),
  Running: Schema.optional(Schema.Boolean),
  ExitCode: Schema.optional(Schema.Number),
  ProcessConfig: Schema.optional(
    Schema.Struct({
      privileged: Schema.optional(Schema.Boolean),
      user: Schema.optional(Schema.String),
      tty: Schema.optional(Schema.Boolean),
      entrypoint: Schema.optional(Schema.String),
      arguments: Schema.optional(Schema.Array(Schema.String)),
    }),
  ),
  OpenStdin: Schema.optional(Schema.Boolean),
  OpenStderr: Schema.optional(Schema.Boolean),
  OpenStdout: Schema.optional(Schema.Boolean),
  ContainerID: Schema.optional(Schema.String),
  Pid: Schema.optional(Schema.Number),
});
export type ExecInspectOutput = typeof ExecInspectOutput.Type;

// The operation
/**
 * Inspect an exec instance
 *
 * Return low-level information about an exec instance.
 *
 * @param id - Exec instance ID
 */
export const ExecInspect = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ExecInspectInput,
  outputSchema: ExecInspectOutput,
  errors: [NotFound] as const,
}));
