import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const SwarmUnlockInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  UnlockKey: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "POST", path: "/swarm/unlock" }));
export type SwarmUnlockInput = typeof SwarmUnlockInput.Type;

// Output Schema
export const SwarmUnlockOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type SwarmUnlockOutput = typeof SwarmUnlockOutput.Type;

// The operation
/**
 * Unlock a locked manager
 * @param UnlockKey - The swarm's unlock key.
 */
export const SwarmUnlock = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: SwarmUnlockInput,
  outputSchema: SwarmUnlockOutput,
}));
