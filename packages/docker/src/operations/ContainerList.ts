import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { BadRequest } from "../errors.ts";

// Input Schema
export const ContainerListInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  all: Schema.optional(Schema.Boolean),
  limit: Schema.optional(Schema.Number),
  size: Schema.optional(Schema.Boolean),
  filters: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "GET", path: "/containers/json" }));
export type ContainerListInput = typeof ContainerListInput.Type;

// Output Schema
export const ContainerListOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Array(
  Schema.Struct({
    Id: Schema.optional(Schema.String),
    Names: Schema.optional(Schema.Array(Schema.String)),
    Image: Schema.optional(Schema.String),
    ImageID: Schema.optional(Schema.String),
    Command: Schema.optional(Schema.String),
    Created: Schema.optional(Schema.Number),
    Ports: Schema.optional(
      Schema.Array(
        Schema.Struct({
          IP: Schema.optional(Schema.String),
          PrivatePort: Schema.Number,
          PublicPort: Schema.optional(Schema.Number),
          Type: Schema.Literals(["tcp", "udp", "sctp"]),
        }),
      ),
    ),
    SizeRw: Schema.optional(Schema.Number),
    SizeRootFs: Schema.optional(Schema.Number),
    Labels: Schema.optional(Schema.Record(Schema.String, Schema.String)),
    State: Schema.optional(Schema.String),
    Status: Schema.optional(Schema.String),
    HostConfig: Schema.optional(
      Schema.Struct({
        NetworkMode: Schema.optional(Schema.String),
      }),
    ),
    NetworkSettings: Schema.optional(
      Schema.Struct({
        Networks: Schema.optional(
          Schema.Record(
            Schema.String,
            Schema.Struct({
              IPAMConfig: Schema.optional(
                Schema.NullOr(
                  Schema.Struct({
                    IPv4Address: Schema.optional(Schema.String),
                    IPv6Address: Schema.optional(Schema.String),
                    LinkLocalIPs: Schema.optional(Schema.Array(Schema.String)),
                  }),
                ),
              ),
              Links: Schema.optional(Schema.Array(Schema.String)),
              MacAddress: Schema.optional(Schema.String),
              Aliases: Schema.optional(Schema.Array(Schema.String)),
              NetworkID: Schema.optional(Schema.String),
              EndpointID: Schema.optional(Schema.String),
              Gateway: Schema.optional(Schema.String),
              IPAddress: Schema.optional(Schema.String),
              IPPrefixLen: Schema.optional(Schema.Number),
              IPv6Gateway: Schema.optional(Schema.String),
              GlobalIPv6Address: Schema.optional(Schema.String),
              GlobalIPv6PrefixLen: Schema.optional(Schema.Number),
              DriverOpts: Schema.optional(
                Schema.NullOr(Schema.Record(Schema.String, Schema.String)),
              ),
              DNSNames: Schema.optional(Schema.Array(Schema.String)),
            }),
          ),
        ),
      }),
    ),
    Mounts: Schema.optional(
      Schema.Array(
        Schema.Struct({
          Type: Schema.optional(
            Schema.Literals(["bind", "volume", "tmpfs", "npipe", "cluster"]),
          ),
          Name: Schema.optional(Schema.String),
          Source: Schema.optional(Schema.String),
          Destination: Schema.optional(Schema.String),
          Driver: Schema.optional(Schema.String),
          Mode: Schema.optional(Schema.String),
          RW: Schema.optional(Schema.Boolean),
          Propagation: Schema.optional(Schema.String),
        }),
      ),
    ),
  }),
);
export type ContainerListOutput = typeof ContainerListOutput.Type;

// The operation
/**
 * List containers
 *
 * Returns a list of containers. For details on the format, see the
 * [inspect endpoint](#operation/ContainerInspect).
 * Note that it uses a different, smaller representation of a container
 * than inspecting a single container. For example, the list of linked
 * containers is not propagated .
 *
 * @param all - Return all containers. By default, only running containers are shown.

 * @param limit - Return this number of most recently created containers, including
non-running ones.

 * @param size - Return the size of container as fields `SizeRw` and `SizeRootFs`.

 * @param filters - Filters to process on the container list, encoded as JSON (a
`map[string][]string`). For example, `{"status": ["paused"]}` will
only return paused containers.

Available filters:

- `ancestor`=(`<image-name>[:<tag>]`, `<image id>`, or `<image@digest>`)
- `before`=(`<container id>` or `<container name>`)
- `expose`=(`<port>[/<proto>]`|`<startport-endport>/[<proto>]`)
- `exited=<int>` containers with exit code of `<int>`
- `health`=(`starting`|`healthy`|`unhealthy`|`none`)
- `id=<ID>` a container's ID
- `isolation=`(`default`|`process`|`hyperv`) (Windows daemon only)
- `is-task=`(`true`|`false`)
- `label=key` or `label="key=value"` of a container label
- `name=<name>` a container's name
- `network`=(`<network id>` or `<network name>`)
- `publish`=(`<port>[/<proto>]`|`<startport-endport>/[<proto>]`)
- `since`=(`<container id>` or `<container name>`)
- `status=`(`created`|`restarting`|`running`|`removing`|`paused`|`exited`|`dead`)
- `volume`=(`<volume name>` or `<mount point destination>`)

 */
export const ContainerList = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ContainerListInput,
  outputSchema: ContainerListOutput,
  errors: [BadRequest] as const,
}));
