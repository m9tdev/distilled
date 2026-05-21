import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ServiceDeleteInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
}).pipe(T.Http({ method: "DELETE", path: "/services/{id}" }));
export type ServiceDeleteInput = typeof ServiceDeleteInput.Type;

// Output Schema
export const ServiceDeleteOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type ServiceDeleteOutput = typeof ServiceDeleteOutput.Type;

// The operation
/**
 * Delete a service
 *
 * @param id - ID or name of service.
 */
export const ServiceDelete = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ServiceDeleteInput,
  outputSchema: ServiceDeleteOutput,
  errors: [NotFound] as const,
}));
