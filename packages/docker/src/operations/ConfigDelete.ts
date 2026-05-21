import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ConfigDeleteInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
}).pipe(T.Http({ method: "DELETE", path: "/configs/{id}" }));
export type ConfigDeleteInput = typeof ConfigDeleteInput.Type;

// Output Schema
export const ConfigDeleteOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type ConfigDeleteOutput = typeof ConfigDeleteOutput.Type;

// The operation
/**
 * Delete a config
 *
 * @param id - ID of the config
 */
export const ConfigDelete = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ConfigDeleteInput,
  outputSchema: ConfigDeleteOutput,
  errors: [NotFound] as const,
}));
