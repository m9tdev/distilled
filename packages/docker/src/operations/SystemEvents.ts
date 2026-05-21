import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { BadRequest } from "../errors.ts";

// Input Schema
export const SystemEventsInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  since: Schema.optional(Schema.String),
  until: Schema.optional(Schema.String),
  filters: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "GET", path: "/events" }));
export type SystemEventsInput = typeof SystemEventsInput.Type;

// Output Schema
export const SystemEventsOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  Type: Schema.optional(
    Schema.Literals([
      "builder",
      "config",
      "container",
      "daemon",
      "image",
      "network",
      "node",
      "plugin",
      "secret",
      "service",
      "volume",
    ]),
  ),
  Action: Schema.optional(Schema.String),
  Actor: Schema.optional(
    Schema.Struct({
      ID: Schema.optional(Schema.String),
      Attributes: Schema.optional(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  scope: Schema.optional(Schema.Literals(["local", "swarm"])),
  time: Schema.optional(Schema.Number),
  timeNano: Schema.optional(Schema.Number),
});
export type SystemEventsOutput = typeof SystemEventsOutput.Type;

// The operation
/**
 * Monitor events
 *
 * Stream real-time events from the server.
 * Various objects within Docker report events when something happens to them.
 * Containers report these events: `attach`, `commit`, `copy`, `create`, `destroy`, `detach`, `die`, `exec_create`, `exec_detach`, `exec_start`, `exec_die`, `export`, `health_status`, `kill`, `oom`, `pause`, `rename`, `resize`, `restart`, `start`, `stop`, `top`, `unpause`, `update`, and `prune`
 * Images report these events: `delete`, `import`, `load`, `pull`, `push`, `save`, `tag`, `untag`, and `prune`
 * Volumes report these events: `create`, `mount`, `unmount`, `destroy`, and `prune`
 * Networks report these events: `create`, `connect`, `disconnect`, `destroy`, `update`, `remove`, and `prune`
 * The Docker daemon reports these events: `reload`
 * Services report these events: `create`, `update`, and `remove`
 * Nodes report these events: `create`, `update`, and `remove`
 * Secrets report these events: `create`, `update`, and `remove`
 * Configs report these events: `create`, `update`, and `remove`
 * The Builder reports `prune` events
 *
 * @param since - Show events created since this timestamp then stream new events.
 * @param until - Show events created until this timestamp then stop streaming.
 * @param filters - A JSON encoded value of filters (a `map[string][]string`) to process on the event list. Available filters:

- `config=<string>` config name or ID
- `container=<string>` container name or ID
- `daemon=<string>` daemon name or ID
- `event=<string>` event type
- `image=<string>` image name or ID
- `label=<string>` image or container label
- `network=<string>` network name or ID
- `node=<string>` node ID
- `plugin`=<string> plugin name or ID
- `scope`=<string> local or swarm
- `secret=<string>` secret name or ID
- `service=<string>` service name or ID
- `type=<string>` object to filter by, one of `container`, `image`, `volume`, `network`, `daemon`, `plugin`, `node`, `service`, `secret` or `config`
- `volume=<string>` volume name

 */
export const SystemEvents = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: SystemEventsInput,
  outputSchema: SystemEventsOutput,
  errors: [BadRequest] as const,
}));
