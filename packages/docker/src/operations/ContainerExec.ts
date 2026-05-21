import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound, Conflict } from "../errors.ts";

// Input Schema
export const ContainerExecInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  AttachStdin: Schema.optional(Schema.Boolean),
  AttachStdout: Schema.optional(Schema.Boolean),
  AttachStderr: Schema.optional(Schema.Boolean),
  ConsoleSize: Schema.optional(Schema.NullOr(Schema.Array(Schema.Number))),
  DetachKeys: Schema.optional(Schema.String),
  Tty: Schema.optional(Schema.Boolean),
  Env: Schema.optional(Schema.Array(Schema.String)),
  Cmd: Schema.optional(Schema.Array(Schema.String)),
  Privileged: Schema.optional(Schema.Boolean),
  User: Schema.optional(Schema.String),
  WorkingDir: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "POST", path: "/containers/{id}/exec" }));
export type ContainerExecInput = typeof ContainerExecInput.Type;

// Output Schema
export const ContainerExecOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  Id: Schema.String,
});
export type ContainerExecOutput = typeof ContainerExecOutput.Type;

// The operation
/**
 * Create an exec instance
 *
 * Run a command inside a running container.
 *
 * @param id - ID or name of container
 * @param AttachStdin - Attach to `stdin` of the exec command.
 * @param AttachStdout - Attach to `stdout` of the exec command.
 * @param AttachStderr - Attach to `stderr` of the exec command.
 * @param ConsoleSize - Initial console size, as an `[height, width]` array.
 * @param DetachKeys - Override the key sequence for detaching a container. Format is
a single character `[a-Z]` or `ctrl-<value>` where `<value>`
is one of: `a-z`, `@`, `^`, `[`, `,` or `_`.

 * @param Tty - Allocate a pseudo-TTY.
 * @param Env - A list of environment variables in the form `["VAR=value", ...]`.

 * @param Cmd - Command to run, as a string or array of strings.
 * @param Privileged - Runs the exec process with extended privileges.
 * @param User - The user, and optionally, group to run the exec process inside
the container. Format is one of: `user`, `user:group`, `uid`,
or `uid:gid`.

 * @param WorkingDir - The working directory for the exec process inside the container.

 */
export const ContainerExec = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ContainerExecInput,
  outputSchema: ContainerExecOutput,
  errors: [NotFound, Conflict] as const,
}));
