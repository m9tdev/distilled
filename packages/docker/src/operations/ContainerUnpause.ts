import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ContainerUnpauseInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
}).pipe(T.Http({ method: "POST", path: "/containers/{id}/unpause" }));
export type ContainerUnpauseInput = typeof ContainerUnpauseInput.Type;

// Output Schema
export const ContainerUnpauseOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type ContainerUnpauseOutput = typeof ContainerUnpauseOutput.Type;

// The operation
/**
 * Unpause a container
 *
 * Resume a container which has been paused.
 *
 * @param id - ID or name of the container
 */
export const ContainerUnpause = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ContainerUnpauseInput,
  outputSchema: ContainerUnpauseOutput,
  errors: [NotFound] as const,
}));
