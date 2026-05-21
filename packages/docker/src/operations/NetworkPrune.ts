import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const NetworkPruneInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  filters: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "POST", path: "/networks/prune" }));
export type NetworkPruneInput = typeof NetworkPruneInput.Type;

// Output Schema
export const NetworkPruneOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  NetworksDeleted: Schema.optional(Schema.Array(Schema.String)),
});
export type NetworkPruneOutput = typeof NetworkPruneOutput.Type;

// The operation
/**
 * Delete unused networks
 *
 * @param filters - Filters to process on the prune list, encoded as JSON (a `map[string][]string`).

Available filters:
- `until=<timestamp>` Prune networks created before this timestamp. The `<timestamp>` can be Unix timestamps, date formatted timestamps, or Go duration strings (e.g. `10m`, `1h30m`) computed relative to the daemon machine’s time.
- `label` (`label=<key>`, `label=<key>=<value>`, `label!=<key>`, or `label!=<key>=<value>`) Prune networks with (or without, in case `label!=...` is used) the specified labels.

 */
export const NetworkPrune = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: NetworkPruneInput,
  outputSchema: NetworkPruneOutput,
}));
