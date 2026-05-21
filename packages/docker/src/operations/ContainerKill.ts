import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound, Conflict } from "../errors.ts";

// Input Schema
export const ContainerKillInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  signal: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "POST", path: "/containers/{id}/kill" }));
export type ContainerKillInput = typeof ContainerKillInput.Type;

// Output Schema
export const ContainerKillOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type ContainerKillOutput = typeof ContainerKillOutput.Type;

// The operation
/**
 * Kill a container
 *
 * Send a POSIX signal to a container, defaulting to killing to the
 * container.
 *
 * @param id - ID or name of the container
 * @param signal - Signal to send to the container as an integer or string (e.g. `SIGINT`).

 */
export const ContainerKill = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ContainerKillInput,
  outputSchema: ContainerKillOutput,
  errors: [NotFound, Conflict] as const,
}));
