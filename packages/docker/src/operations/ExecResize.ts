import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { BadRequest, NotFound } from "../errors.ts";

// Input Schema
export const ExecResizeInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  h: Schema.optional(Schema.Number),
  w: Schema.optional(Schema.Number),
}).pipe(T.Http({ method: "POST", path: "/exec/{id}/resize" }));
export type ExecResizeInput = typeof ExecResizeInput.Type;

// Output Schema
export const ExecResizeOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type ExecResizeOutput = typeof ExecResizeOutput.Type;

// The operation
/**
 * Resize an exec instance
 *
 * Resize the TTY session used by an exec instance. This endpoint only works
 * if `tty` was specified as part of creating and starting the exec instance.
 *
 * @param id - Exec instance ID
 * @param h - Height of the TTY session in characters
 * @param w - Width of the TTY session in characters
 */
export const ExecResize = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ExecResizeInput,
  outputSchema: ExecResizeOutput,
  errors: [BadRequest, NotFound] as const,
}));
