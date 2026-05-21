import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const SwarmUnlockkeyInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct(
  {},
).pipe(T.Http({ method: "GET", path: "/swarm/unlockkey" }));
export type SwarmUnlockkeyInput = typeof SwarmUnlockkeyInput.Type;

// Output Schema
export const SwarmUnlockkeyOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  UnlockKey: Schema.optional(Schema.String),
});
export type SwarmUnlockkeyOutput = typeof SwarmUnlockkeyOutput.Type;

// The operation
/**
 * Get the unlock key
 */
export const SwarmUnlockkey = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: SwarmUnlockkeyInput,
  outputSchema: SwarmUnlockkeyOutput,
}));
