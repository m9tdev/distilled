import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ServiceLogsInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  details: Schema.optional(Schema.Boolean),
  follow: Schema.optional(Schema.Boolean),
  stdout: Schema.optional(Schema.Boolean),
  stderr: Schema.optional(Schema.Boolean),
  since: Schema.optional(Schema.Number),
  timestamps: Schema.optional(Schema.Boolean),
  tail: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "GET", path: "/services/{id}/logs" }));
export type ServiceLogsInput = typeof ServiceLogsInput.Type;

// Output Schema
export const ServiceLogsOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.String;
export type ServiceLogsOutput = typeof ServiceLogsOutput.Type;

// The operation
/**
 * Get service logs
 *
 * Get `stdout` and `stderr` logs from a service. See also
 * [`/containers/{id}/logs`](#operation/ContainerLogs).
 * **Note**: This endpoint works only for services with the `local`,
 * `json-file` or `journald` logging drivers.
 *
 * @param id - ID or name of the service
 * @param details - Show service context and extra details provided to logs.
 * @param follow - Keep connection after returning logs.
 * @param stdout - Return logs from `stdout`
 * @param stderr - Return logs from `stderr`
 * @param since - Only return logs since this time, as a UNIX timestamp
 * @param timestamps - Add timestamps to every log line
 * @param tail - Only return this number of log lines from the end of the logs.
Specify as an integer or `all` to output all log lines.

 */
export const ServiceLogs = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ServiceLogsInput,
  outputSchema: ServiceLogsOutput,
  errors: [NotFound] as const,
}));
