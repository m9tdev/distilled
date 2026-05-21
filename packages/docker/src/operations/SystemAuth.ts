import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { SensitiveString } from "../sensitive.ts";

// Input Schema
export const SystemAuthInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  username: Schema.optional(Schema.String),
  password: Schema.optional(SensitiveString),
  email: Schema.optional(Schema.String),
  serveraddress: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "POST", path: "/auth" }));
export type SystemAuthInput = typeof SystemAuthInput.Type;

// Output Schema
export const SystemAuthOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  Status: Schema.String,
  IdentityToken: Schema.optional(Schema.String),
});
export type SystemAuthOutput = typeof SystemAuthOutput.Type;

// The operation
/**
 * Check auth configuration
 *
 * Validate credentials for a registry and, if available, get an identity
 * token for accessing the registry without password.
 */
export const SystemAuth = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: SystemAuthInput,
  outputSchema: SystemAuthOutput,
}));
