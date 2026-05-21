import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ContainerLogsInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  follow: Schema.optional(Schema.Boolean),
  stdout: Schema.optional(Schema.Boolean),
  stderr: Schema.optional(Schema.Boolean),
  since: Schema.optional(Schema.Number),
  until: Schema.optional(Schema.Number),
  timestamps: Schema.optional(Schema.Boolean),
  tail: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "GET", path: "/containers/{id}/logs" }));
export type ContainerLogsInput = typeof ContainerLogsInput.Type;

// Output Schema
export const ContainerLogsOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.String;
export type ContainerLogsOutput = typeof ContainerLogsOutput.Type;

// The operation
/**
 * Get container logs
 *
 * Get `stdout` and `stderr` logs from a container.
 * Note: This endpoint works only for containers with the `json-file` or
 * `journald` logging driver.
 *
 * @param id - ID or name of the container
 * @param follow - Keep connection after returning logs.
 * @param stdout - Return logs from `stdout`
 * @param stderr - Return logs from `stderr`
 * @param since - Only return logs since this time, as a UNIX timestamp
 * @param until - Only return logs before this time, as a UNIX timestamp
 * @param timestamps - Add timestamps to every log line
 * @param tail - Only return this number of log lines from the end of the logs.
Specify as an integer or `all` to output all log lines.

 */
export const ContainerLogs = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ContainerLogsInput,
  outputSchema: ContainerLogsOutput,
  errors: [NotFound] as const,
}));
