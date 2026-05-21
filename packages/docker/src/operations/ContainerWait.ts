import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { BadRequest, NotFound } from "../errors.ts";

// Input Schema
export const ContainerWaitInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  condition: Schema.optional(
    Schema.Literals(["not-running", "next-exit", "removed"]),
  ),
}).pipe(T.Http({ method: "POST", path: "/containers/{id}/wait" }));
export type ContainerWaitInput = typeof ContainerWaitInput.Type;

// Output Schema
export const ContainerWaitOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  StatusCode: Schema.Number,
  Error: Schema.optional(
    Schema.Struct({
      Message: Schema.optional(Schema.String),
    }),
  ),
});
export type ContainerWaitOutput = typeof ContainerWaitOutput.Type;

// The operation
/**
 * Wait for a container
 *
 * Block until a container stops, then returns the exit code.
 *
 * @param id - ID or name of the container
 * @param condition - Wait until a container state reaches the given condition.

Defaults to `not-running` if omitted or empty.

 */
export const ContainerWait = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ContainerWaitInput,
  outputSchema: ContainerWaitOutput,
  errors: [BadRequest, NotFound] as const,
}));
