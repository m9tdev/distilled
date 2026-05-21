import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ContainerRestartInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  signal: Schema.optional(Schema.String),
  t: Schema.optional(Schema.Number),
}).pipe(T.Http({ method: "POST", path: "/containers/{id}/restart" }));
export type ContainerRestartInput = typeof ContainerRestartInput.Type;

// Output Schema
export const ContainerRestartOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type ContainerRestartOutput = typeof ContainerRestartOutput.Type;

// The operation
/**
 * Restart a container
 *
 * @param id - ID or name of the container
 * @param signal - Signal to send to the container as an integer or string (e.g. `SIGINT`).

 * @param t - Number of seconds to wait before killing the container
 */
export const ContainerRestart = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ContainerRestartInput,
  outputSchema: ContainerRestartOutput,
  errors: [NotFound] as const,
}));
