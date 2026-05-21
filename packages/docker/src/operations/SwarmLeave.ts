import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const SwarmLeaveInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  force: Schema.optional(Schema.Boolean),
}).pipe(T.Http({ method: "POST", path: "/swarm/leave" }));
export type SwarmLeaveInput = typeof SwarmLeaveInput.Type;

// Output Schema
export const SwarmLeaveOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type SwarmLeaveOutput = typeof SwarmLeaveOutput.Type;

// The operation
/**
 * Leave a swarm
 *
 * @param force - Force leave swarm, even if this is the last manager or that it will
break the cluster.

 */
export const SwarmLeave = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: SwarmLeaveInput,
  outputSchema: SwarmLeaveOutput,
}));
