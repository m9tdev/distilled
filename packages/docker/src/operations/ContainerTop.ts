import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ContainerTopInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  ps_args: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "GET", path: "/containers/{id}/top" }));
export type ContainerTopInput = typeof ContainerTopInput.Type;

// Output Schema
export const ContainerTopOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  Titles: Schema.optional(Schema.Array(Schema.String)),
  Processes: Schema.optional(Schema.Array(Schema.Array(Schema.String))),
});
export type ContainerTopOutput = typeof ContainerTopOutput.Type;

// The operation
/**
 * List processes running inside a container
 *
 * On Unix systems, this is done by running the `ps` command. This endpoint
 * is not supported on Windows.
 *
 * @param id - ID or name of the container
 * @param ps_args - The arguments to pass to `ps`. For example, `aux`
 */
export const ContainerTop = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ContainerTopInput,
  outputSchema: ContainerTopOutput,
  errors: [NotFound] as const,
}));
