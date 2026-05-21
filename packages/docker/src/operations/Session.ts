import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { BadRequest } from "../errors.ts";

// Input Schema
export const SessionInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({}).pipe(
  T.Http({ method: "POST", path: "/session" }),
);
export type SessionInput = typeof SessionInput.Type;

// Output Schema
export const SessionOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type SessionOutput = typeof SessionOutput.Type;

// The operation
/**
 * Initialize interactive session
 *
 * Start a new interactive session with a server. Session allows server to
 * call back to the client for advanced capabilities.
 * ### Hijacking
 * This endpoint hijacks the HTTP connection to HTTP2 transport that allows
 * the client to expose gPRC services on that connection.
 * For example, the client sends this request to upgrade the connection:
 * ```
 * POST /session HTTP/1.1
 * Upgrade: h2c
 * Connection: Upgrade
 * ```
 * The Docker daemon responds with a `101 UPGRADED` response follow with
 * the raw stream:
 * ```
 * HTTP/1.1 101 UPGRADED
 * Connection: Upgrade
 * Upgrade: h2c
 * ```
 */
export const Session = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: SessionInput,
  outputSchema: SessionOutput,
  errors: [BadRequest] as const,
}));
