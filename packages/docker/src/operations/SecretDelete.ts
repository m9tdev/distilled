import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const SecretDeleteInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
}).pipe(T.Http({ method: "DELETE", path: "/secrets/{id}" }));
export type SecretDeleteInput = typeof SecretDeleteInput.Type;

// Output Schema
export const SecretDeleteOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type SecretDeleteOutput = typeof SecretDeleteOutput.Type;

// The operation
/**
 * Delete a secret
 *
 * @param id - ID of the secret
 */
export const SecretDelete = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: SecretDeleteInput,
  outputSchema: SecretDeleteOutput,
  errors: [NotFound] as const,
}));
