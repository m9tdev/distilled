import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { BadRequest, NotFound } from "../errors.ts";

// Input Schema
export const ContainerAttachWebsocketInput =
  /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
    id: Schema.String.pipe(T.PathParam()),
    detachKeys: Schema.optional(Schema.String),
    logs: Schema.optional(Schema.Boolean),
    stream: Schema.optional(Schema.Boolean),
    stdin: Schema.optional(Schema.Boolean),
    stdout: Schema.optional(Schema.Boolean),
    stderr: Schema.optional(Schema.Boolean),
  }).pipe(T.Http({ method: "GET", path: "/containers/{id}/attach/ws" }));
export type ContainerAttachWebsocketInput =
  typeof ContainerAttachWebsocketInput.Type;

// Output Schema
export const ContainerAttachWebsocketOutput =
  /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type ContainerAttachWebsocketOutput =
  typeof ContainerAttachWebsocketOutput.Type;

// The operation
/**
 * Attach to a container via a websocket
 *
 * @param id - ID or name of the container
 * @param detachKeys - Override the key sequence for detaching a container.Format is a single
character `[a-Z]` or `ctrl-<value>` where `<value>` is one of: `a-z`,
`@`, `^`, `[`, `,`, or `_`.

 * @param logs - Return logs
 * @param stream - Return stream
 * @param stdin - Attach to `stdin`
 * @param stdout - Attach to `stdout`
 * @param stderr - Attach to `stderr`
 */
export const ContainerAttachWebsocket = /*@__PURE__*/ /*#__PURE__*/ API.make(
  () => ({
    inputSchema: ContainerAttachWebsocketInput,
    outputSchema: ContainerAttachWebsocketOutput,
    errors: [BadRequest, NotFound] as const,
  }),
);
