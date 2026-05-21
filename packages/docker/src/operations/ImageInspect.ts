import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ImageInspectInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  name: Schema.String.pipe(T.PathParam()),
}).pipe(T.Http({ method: "GET", path: "/images/{name}/json" }));
export type ImageInspectInput = typeof ImageInspectInput.Type;

// Output Schema
export const ImageInspectOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  Id: Schema.optional(Schema.String),
  RepoTags: Schema.optional(Schema.Array(Schema.String)),
  RepoDigests: Schema.optional(Schema.Array(Schema.String)),
  Parent: Schema.optional(Schema.String),
  Comment: Schema.optional(Schema.String),
  Created: Schema.optional(Schema.NullOr(Schema.String)),
  Container: Schema.optional(Schema.String),
  ContainerConfig: Schema.optional(
    Schema.Struct({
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
    }),
  ),
  DockerVersion: Schema.optional(Schema.String),
  Author: Schema.optional(Schema.String),
  Config: Schema.optional(
    Schema.Struct({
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
    }),
  ),
  Architecture: Schema.optional(Schema.String),
  Variant: Schema.optional(Schema.NullOr(Schema.String)),
  Os: Schema.optional(Schema.String),
  OsVersion: Schema.optional(Schema.NullOr(Schema.String)),
  Size: Schema.optional(Schema.Number),
  VirtualSize: Schema.optional(Schema.Number),
  GraphDriver: Schema.optional(
    Schema.Struct({
      Name: Schema.String,
      Data: Schema.Record(Schema.String, Schema.String),
    }),
  ),
  RootFS: Schema.optional(
    Schema.Struct({
      Type: Schema.String,
      Layers: Schema.optional(Schema.Array(Schema.String)),
    }),
  ),
  Metadata: Schema.optional(
    Schema.Struct({
      LastTagTime: Schema.optional(Schema.NullOr(Schema.String)),
    }),
  ),
});
export type ImageInspectOutput = typeof ImageInspectOutput.Type;

// The operation
/**
 * Inspect an image
 *
 * Return low-level information about an image.
 *
 * @param name - Image name or id
 */
export const ImageInspect = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ImageInspectInput,
  outputSchema: ImageInspectOutput,
  errors: [NotFound] as const,
}));
