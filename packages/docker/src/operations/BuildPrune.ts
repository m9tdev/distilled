import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const BuildPruneInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  "keep-storage": Schema.optional(Schema.Number),
  all: Schema.optional(Schema.Boolean),
  filters: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "POST", path: "/build/prune" }));
export type BuildPruneInput = typeof BuildPruneInput.Type;

// Output Schema
export const BuildPruneOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  CachesDeleted: Schema.optional(Schema.Array(Schema.String)),
  SpaceReclaimed: Schema.optional(Schema.Number),
});
export type BuildPruneOutput = typeof BuildPruneOutput.Type;

// The operation
/**
 * Delete builder cache
 *
 * @param keep-storage - Amount of disk space in bytes to keep for cache
 * @param all - Remove all types of build cache
 * @param filters - A JSON encoded value of the filters (a `map[string][]string`) to
process on the list of build cache objects.

Available filters:

- `until=<timestamp>` remove cache older than `<timestamp>`. The `<timestamp>` can be Unix timestamps, date formatted timestamps, or Go duration strings (e.g. `10m`, `1h30m`) computed relative to the daemon's local time.
- `id=<id>`
- `parent=<id>`
- `type=<string>`
- `description=<string>`
- `inuse`
- `shared`
- `private`

 */
export const BuildPrune = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: BuildPruneInput,
  outputSchema: BuildPruneOutput,
}));
