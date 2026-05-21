import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ContainerResizeInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  h: Schema.optional(Schema.Number),
  w: Schema.optional(Schema.Number),
}).pipe(T.Http({ method: "POST", path: "/containers/{id}/resize" }));
export type ContainerResizeInput = typeof ContainerResizeInput.Type;

// Output Schema
export const ContainerResizeOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type ContainerResizeOutput = typeof ContainerResizeOutput.Type;

// The operation
/**
 * Resize a container TTY
 *
 * Resize the TTY for a container.
 *
 * @param id - ID or name of the container
 * @param h - Height of the TTY session in characters
 * @param w - Width of the TTY session in characters
 */
export const ContainerResize = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ContainerResizeInput,
  outputSchema: ContainerResizeOutput,
  errors: [NotFound] as const,
}));
