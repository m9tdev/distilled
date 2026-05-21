import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const SystemVersionInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct(
  {},
).pipe(T.Http({ method: "GET", path: "/version" }));
export type SystemVersionInput = typeof SystemVersionInput.Type;

// Output Schema
export const SystemVersionOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  Platform: Schema.optional(
    Schema.Struct({
      Name: Schema.String,
    }),
  ),
  Components: Schema.optional(
    Schema.Array(
      Schema.Struct({
        Name: Schema.String,
        Version: Schema.String,
        Details: Schema.optional(Schema.NullOr(Schema.Unknown)),
      }),
    ),
  ),
  Version: Schema.optional(Schema.String),
  ApiVersion: Schema.optional(Schema.String),
  MinAPIVersion: Schema.optional(Schema.String),
  GitCommit: Schema.optional(Schema.String),
  GoVersion: Schema.optional(Schema.String),
  Os: Schema.optional(Schema.String),
  Arch: Schema.optional(Schema.String),
  KernelVersion: Schema.optional(Schema.String),
  Experimental: Schema.optional(Schema.Boolean),
  BuildTime: Schema.optional(Schema.String),
});
export type SystemVersionOutput = typeof SystemVersionOutput.Type;

// The operation
/**
 * Get version
 *
 * Returns the version of Docker that is running and various information about the system that Docker is running on.
 */
export const SystemVersion = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: SystemVersionInput,
  outputSchema: SystemVersionOutput,
}));
