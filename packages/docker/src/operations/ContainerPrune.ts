import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const ContainerPruneInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  filters: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "POST", path: "/containers/prune" }));
export type ContainerPruneInput = typeof ContainerPruneInput.Type;

// Output Schema
export const ContainerPruneOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  ContainersDeleted: Schema.optional(Schema.Array(Schema.String)),
  SpaceReclaimed: Schema.optional(Schema.Number),
});
export type ContainerPruneOutput = typeof ContainerPruneOutput.Type;

// The operation
/**
 * Delete stopped containers
 *
 * @param filters - Filters to process on the prune list, encoded as JSON (a `map[string][]string`).

Available filters:
- `until=<timestamp>` Prune containers created before this timestamp. The `<timestamp>` can be Unix timestamps, date formatted timestamps, or Go duration strings (e.g. `10m`, `1h30m`) computed relative to the daemon machine’s time.
- `label` (`label=<key>`, `label=<key>=<value>`, `label!=<key>`, or `label!=<key>=<value>`) Prune containers with (or without, in case `label!=...` is used) the specified labels.

 */
export const ContainerPrune = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ContainerPruneInput,
  outputSchema: ContainerPruneOutput,
}));
