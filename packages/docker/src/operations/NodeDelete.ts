import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const NodeDeleteInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  force: Schema.optional(Schema.Boolean),
}).pipe(T.Http({ method: "DELETE", path: "/nodes/{id}" }));
export type NodeDeleteInput = typeof NodeDeleteInput.Type;

// Output Schema
export const NodeDeleteOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type NodeDeleteOutput = typeof NodeDeleteOutput.Type;

// The operation
/**
 * Delete a node
 *
 * @param id - The ID or name of the node
 * @param force - Force remove a node from the swarm
 */
export const NodeDelete = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: NodeDeleteInput,
  outputSchema: NodeDeleteOutput,
  errors: [NotFound] as const,
}));
