import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const SystemPingInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct(
  {},
).pipe(T.Http({ method: "GET", path: "/_ping" }));
export type SystemPingInput = typeof SystemPingInput.Type;

// Output Schema
export const SystemPingOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.String;
export type SystemPingOutput = typeof SystemPingOutput.Type;

// The operation
/**
 * Ping
 *
 * This is a dummy endpoint you can use to test if the server is accessible.
 */
export const SystemPing = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: SystemPingInput,
  outputSchema: SystemPingOutput,
}));
