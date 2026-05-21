import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { BadRequest, NotFound } from "../errors.ts";

// Input Schema
export const NodeUpdateInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  version: Schema.Number,
  Name: Schema.optional(Schema.String),
  Labels: Schema.optional(Schema.Record(Schema.String, Schema.String)),
  Role: Schema.optional(Schema.Literals(["worker", "manager"])),
  Availability: Schema.optional(Schema.Literals(["active", "pause", "drain"])),
}).pipe(T.Http({ method: "POST", path: "/nodes/{id}/update" }));
export type NodeUpdateInput = typeof NodeUpdateInput.Type;

// Output Schema
export const NodeUpdateOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type NodeUpdateOutput = typeof NodeUpdateOutput.Type;

// The operation
/**
 * Update a node
 *
 * @param id - The ID of the node
 * @param version - The version number of the node object being updated. This is required
to avoid conflicting writes.

 */
export const NodeUpdate = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: NodeUpdateInput,
  outputSchema: NodeUpdateOutput,
  errors: [BadRequest, NotFound] as const,
}));
