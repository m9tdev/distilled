import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ContainerStartInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  detachKeys: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "POST", path: "/containers/{id}/start" }));
export type ContainerStartInput = typeof ContainerStartInput.Type;

// Output Schema
export const ContainerStartOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type ContainerStartOutput = typeof ContainerStartOutput.Type;

// The operation
/**
 * Start a container
 *
 * @param id - ID or name of the container
 * @param detachKeys - Override the key sequence for detaching a container. Format is a
single character `[a-Z]` or `ctrl-<value>` where `<value>` is one
of: `a-z`, `@`, `^`, `[`, `,` or `_`.

 */
export const ContainerStart = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ContainerStartInput,
  outputSchema: ContainerStartOutput,
  errors: [NotFound] as const,
}));
