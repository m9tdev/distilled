import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound, Conflict } from "../errors.ts";

// Input Schema
export const ExecStartInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  Detach: Schema.optional(Schema.Boolean),
  Tty: Schema.optional(Schema.Boolean),
  ConsoleSize: Schema.optional(Schema.NullOr(Schema.Array(Schema.Number))),
}).pipe(T.Http({ method: "POST", path: "/exec/{id}/start" }));
export type ExecStartInput = typeof ExecStartInput.Type;

// Output Schema
export const ExecStartOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type ExecStartOutput = typeof ExecStartOutput.Type;

// The operation
/**
 * Start an exec instance
 *
 * Starts a previously set up exec instance. If detach is true, this endpoint
 * returns immediately after starting the command. Otherwise, it sets up an
 * interactive session with the command.
 *
 * @param id - Exec instance ID
 * @param Detach - Detach from the command.
 * @param Tty - Allocate a pseudo-TTY.
 * @param ConsoleSize - Initial console size, as an `[height, width]` array.
 */
export const ExecStart = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ExecStartInput,
  outputSchema: ExecStartOutput,
  errors: [NotFound, Conflict] as const,
}));
