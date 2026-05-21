import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const DistributionInspectInput =
  /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
    name: Schema.String.pipe(T.PathParam()),
  }).pipe(T.Http({ method: "GET", path: "/distribution/{name}/json" }));
export type DistributionInspectInput = typeof DistributionInspectInput.Type;

// Output Schema
export const DistributionInspectOutput =
  /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
    Descriptor: Schema.Struct({
      mediaType: Schema.optional(Schema.String),
      digest: Schema.optional(Schema.String),
      size: Schema.optional(Schema.Number),
    }),
    Platforms: Schema.Array(
      Schema.Struct({
        architecture: Schema.optional(Schema.String),
        os: Schema.optional(Schema.String),
        "os.version": Schema.optional(Schema.String),
        "os.features": Schema.optional(Schema.Array(Schema.String)),
        variant: Schema.optional(Schema.String),
      }),
    ),
  });
export type DistributionInspectOutput = typeof DistributionInspectOutput.Type;

// The operation
/**
 * Get image information from the registry
 *
 * Return image digest and platform information by contacting the registry.
 *
 * @param name - Image name or id
 */
export const DistributionInspect = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: DistributionInspectInput,
  outputSchema: DistributionInspectOutput,
}));
