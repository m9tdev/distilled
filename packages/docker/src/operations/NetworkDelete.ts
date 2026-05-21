import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { Forbidden, NotFound } from "../errors.ts";

// Input Schema
export const NetworkDeleteInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
}).pipe(T.Http({ method: "DELETE", path: "/networks/{id}" }));
export type NetworkDeleteInput = typeof NetworkDeleteInput.Type;

// Output Schema
export const NetworkDeleteOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type NetworkDeleteOutput = typeof NetworkDeleteOutput.Type;

// The operation
/**
 * Remove a network
 *
 * @param id - Network ID or name
 */
export const NetworkDelete = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: NetworkDeleteInput,
  outputSchema: NetworkDeleteOutput,
  errors: [Forbidden, NotFound] as const,
}));
