import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const TaskLogsInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  details: Schema.optional(Schema.Boolean),
  follow: Schema.optional(Schema.Boolean),
  stdout: Schema.optional(Schema.Boolean),
  stderr: Schema.optional(Schema.Boolean),
  since: Schema.optional(Schema.Number),
  timestamps: Schema.optional(Schema.Boolean),
  tail: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "GET", path: "/tasks/{id}/logs" }));
export type TaskLogsInput = typeof TaskLogsInput.Type;

// Output Schema
export const TaskLogsOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.String;
export type TaskLogsOutput = typeof TaskLogsOutput.Type;

// The operation
/**
 * Get task logs
 *
 * Get `stdout` and `stderr` logs from a task.
 * See also [`/containers/{id}/logs`](#operation/ContainerLogs).
 * **Note**: This endpoint works only for services with the `local`,
 * `json-file` or `journald` logging drivers.
 *
 * @param id - ID of the task
 * @param details - Show task context and extra details provided to logs.
 * @param follow - Keep connection after returning logs.
 * @param stdout - Return logs from `stdout`
 * @param stderr - Return logs from `stderr`
 * @param since - Only return logs since this time, as a UNIX timestamp
 * @param timestamps - Add timestamps to every log line
 * @param tail - Only return this number of log lines from the end of the logs.
Specify as an integer or `all` to output all log lines.

 */
export const TaskLogs = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: TaskLogsInput,
  outputSchema: TaskLogsOutput,
  errors: [NotFound] as const,
}));
