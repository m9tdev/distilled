import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ImageCommitInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  container: Schema.optional(Schema.String),
  repo: Schema.optional(Schema.String),
  tag: Schema.optional(Schema.String),
  comment: Schema.optional(Schema.String),
  author: Schema.optional(Schema.String),
  pause: Schema.optional(Schema.Boolean),
  changes: Schema.optional(Schema.String),
  Hostname: Schema.optional(Schema.String),
  Domainname: Schema.optional(Schema.String),
  User: Schema.optional(Schema.String),
  AttachStdin: Schema.optional(Schema.Boolean),
  AttachStdout: Schema.optional(Schema.Boolean),
  AttachStderr: Schema.optional(Schema.Boolean),
  ExposedPorts: Schema.optional(
    Schema.NullOr(
      Schema.Record(Schema.String, Schema.Literals(["[object Object]"])),
    ),
  ),
  Tty: Schema.optional(Schema.Boolean),
  OpenStdin: Schema.optional(Schema.Boolean),
  StdinOnce: Schema.optional(Schema.Boolean),
  Env: Schema.optional(Schema.Array(Schema.String)),
  Cmd: Schema.optional(Schema.Array(Schema.String)),
  Healthcheck: Schema.optional(
    Schema.Struct({
      Test: Schema.optional(Schema.Array(Schema.String)),
      Interval: Schema.optional(Schema.Number),
      Timeout: Schema.optional(Schema.Number),
      Retries: Schema.optional(Schema.Number),
      StartPeriod: Schema.optional(Schema.Number),
      StartInterval: Schema.optional(Schema.Number),
    }),
  ),
  ArgsEscaped: Schema.optional(Schema.NullOr(Schema.Boolean)),
  Image: Schema.optional(Schema.String),
  Volumes: Schema.optional(
    Schema.Record(Schema.String, Schema.Literals(["[object Object]"])),
  ),
  WorkingDir: Schema.optional(Schema.String),
  Entrypoint: Schema.optional(Schema.Array(Schema.String)),
  NetworkDisabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
  MacAddress: Schema.optional(Schema.NullOr(Schema.String)),
  OnBuild: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
  Labels: Schema.optional(Schema.Record(Schema.String, Schema.String)),
  StopSignal: Schema.optional(Schema.NullOr(Schema.String)),
  StopTimeout: Schema.optional(Schema.NullOr(Schema.Number)),
  Shell: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
}).pipe(T.Http({ method: "POST", path: "/commit" }));
export type ImageCommitInput = typeof ImageCommitInput.Type;

// Output Schema
export const ImageCommitOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  Id: Schema.String,
});
export type ImageCommitOutput = typeof ImageCommitOutput.Type;

// The operation
/**
 * Create a new image from a container
 *
 * @param container - The ID or name of the container to commit
 * @param repo - Repository name for the created image
 * @param tag - Tag name for the create image
 * @param comment - Commit message
 * @param author - Author of the image (e.g., `John Hannibal Smith <hannibal@a-team.com>`)
 * @param pause - Whether to pause the container before committing
 * @param changes - `Dockerfile` instructions to apply while committing
 */
export const ImageCommit = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ImageCommitInput,
  outputSchema: ImageCommitOutput,
  errors: [NotFound] as const,
}));
