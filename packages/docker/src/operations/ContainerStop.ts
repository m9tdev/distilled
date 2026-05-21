import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ContainerStopInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  signal: Schema.optional(Schema.String),
  t: Schema.optional(Schema.Number),
}).pipe(T.Http({ method: "POST", path: "/containers/{id}/stop" }));
export type ContainerStopInput = typeof ContainerStopInput.Type;

// Output Schema
export const ContainerStopOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type ContainerStopOutput = typeof ContainerStopOutput.Type;

// The operation
/**
 * Stop a container
 *
 * @param id - ID or name of the container
 * @param signal - Signal to send to the container as an integer or string (e.g. `SIGINT`).

 * @param t - Number of seconds to wait before killing the container
 */
export const ContainerStop = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ContainerStopInput,
  outputSchema: ContainerStopOutput,
  errors: [NotFound] as const,
}));
