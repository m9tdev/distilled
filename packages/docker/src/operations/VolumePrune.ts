import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const VolumePruneInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  filters: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "POST", path: "/volumes/prune" }));
export type VolumePruneInput = typeof VolumePruneInput.Type;

// Output Schema
export const VolumePruneOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  VolumesDeleted: Schema.optional(Schema.Array(Schema.String)),
  SpaceReclaimed: Schema.optional(Schema.Number),
});
export type VolumePruneOutput = typeof VolumePruneOutput.Type;

// The operation
/**
 * Delete unused volumes
 *
 * @param filters - Filters to process on the prune list, encoded as JSON (a `map[string][]string`).

Available filters:
- `label` (`label=<key>`, `label=<key>=<value>`, `label!=<key>`, or `label!=<key>=<value>`) Prune volumes with (or without, in case `label!=...` is used) the specified labels.
- `all` (`all=true`) - Consider all (local) volumes for pruning and not just anonymous volumes.

 */
export const VolumePrune = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: VolumePruneInput,
  outputSchema: VolumePruneOutput,
}));
