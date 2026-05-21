import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { Forbidden, NotFound } from "../errors.ts";

// Input Schema
export const NetworkDisconnectInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct(
  {
    id: Schema.String.pipe(T.PathParam()),
    Container: Schema.optional(Schema.String),
    Force: Schema.optional(Schema.Boolean),
  },
).pipe(T.Http({ method: "POST", path: "/networks/{id}/disconnect" }));
export type NetworkDisconnectInput = typeof NetworkDisconnectInput.Type;

// Output Schema
export const NetworkDisconnectOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type NetworkDisconnectOutput = typeof NetworkDisconnectOutput.Type;

// The operation
/**
 * Disconnect a container from a network
 *
 * @param id - Network ID or name
 * @param Container - The ID or name of the container to disconnect from the network.

 * @param Force - Force the container to disconnect from the network.

 */
export const NetworkDisconnect = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: NetworkDisconnectInput,
  outputSchema: NetworkDisconnectOutput,
  errors: [Forbidden, NotFound] as const,
}));
