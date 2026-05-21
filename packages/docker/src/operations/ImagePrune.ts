import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const ImagePruneInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  filters: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "POST", path: "/images/prune" }));
export type ImagePruneInput = typeof ImagePruneInput.Type;

// Output Schema
export const ImagePruneOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  ImagesDeleted: Schema.optional(
    Schema.Array(
      Schema.Struct({
        Untagged: Schema.optional(Schema.String),
        Deleted: Schema.optional(Schema.String),
      }),
    ),
  ),
  SpaceReclaimed: Schema.optional(Schema.Number),
});
export type ImagePruneOutput = typeof ImagePruneOutput.Type;

// The operation
/**
 * Delete unused images
 *
 * @param filters - Filters to process on the prune list, encoded as JSON (a `map[string][]string`). Available filters:

- `dangling=<boolean>` When set to `true` (or `1`), prune only
   unused *and* untagged images. When set to `false`
   (or `0`), all unused images are pruned.
- `until=<string>` Prune images created before this timestamp. The `<timestamp>` can be Unix timestamps, date formatted timestamps, or Go duration strings (e.g. `10m`, `1h30m`) computed relative to the daemon machine’s time.
- `label` (`label=<key>`, `label=<key>=<value>`, `label!=<key>`, or `label!=<key>=<value>`) Prune images with (or without, in case `label!=...` is used) the specified labels.

 */
export const ImagePrune = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ImagePruneInput,
  outputSchema: ImagePruneOutput,
}));
