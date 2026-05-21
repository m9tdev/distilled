import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { BadRequest, NotFound, Conflict } from "../errors.ts";

// Input Schema
export const ContainerDeleteInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  v: Schema.optional(Schema.Boolean),
  force: Schema.optional(Schema.Boolean),
  link: Schema.optional(Schema.Boolean),
}).pipe(T.Http({ method: "DELETE", path: "/containers/{id}" }));
export type ContainerDeleteInput = typeof ContainerDeleteInput.Type;

// Output Schema
export const ContainerDeleteOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type ContainerDeleteOutput = typeof ContainerDeleteOutput.Type;

// The operation
/**
 * Remove a container
 *
 * @param id - ID or name of the container
 * @param v - Remove anonymous volumes associated with the container.
 * @param force - If the container is running, kill it before removing it.
 * @param link - Remove the specified link associated with the container.
 */
export const ContainerDelete = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ContainerDeleteInput,
  outputSchema: ContainerDeleteOutput,
  errors: [BadRequest, NotFound, Conflict] as const,
}));
