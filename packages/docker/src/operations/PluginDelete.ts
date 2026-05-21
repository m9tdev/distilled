import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const PluginDeleteInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  name: Schema.String.pipe(T.PathParam()),
  force: Schema.optional(Schema.Boolean),
}).pipe(T.Http({ method: "DELETE", path: "/plugins/{name}" }));
export type PluginDeleteInput = typeof PluginDeleteInput.Type;

// Output Schema
export const PluginDeleteOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  Id: Schema.optional(Schema.String),
  Name: Schema.String,
  Enabled: Schema.Boolean,
  Settings: Schema.Struct({
    Mounts: Schema.Array(
      Schema.Struct({
        Name: Schema.String,
        Description: Schema.String,
        Settable: Schema.Array(Schema.String),
        Source: Schema.String,
        Destination: Schema.String,
        Type: Schema.String,
        Options: Schema.Array(Schema.String),
      }),
    ),
    Env: Schema.Array(Schema.String),
    Args: Schema.Array(Schema.String),
    Devices: Schema.Array(
      Schema.Struct({
        Name: Schema.String,
        Description: Schema.String,
        Settable: Schema.Array(Schema.String),
        Path: Schema.String,
      }),
    ),
  }),
  PluginReference: Schema.optional(Schema.String),
  Config: Schema.Struct({
    DockerVersion: Schema.optional(Schema.String),
    Description: Schema.String,
    Documentation: Schema.String,
    Interface: Schema.Struct({
      Types: Schema.Array(
        Schema.Struct({
          Prefix: Schema.String,
          Capability: Schema.String,
          Version: Schema.String,
        }),
      ),
      Socket: Schema.String,
      ProtocolScheme: Schema.optional(
        Schema.Literals(["", "moby.plugins.http/v1"]),
      ),
    }),
    Entrypoint: Schema.Array(Schema.String),
    WorkDir: Schema.String,
    User: Schema.optional(
      Schema.Struct({
        UID: Schema.optional(Schema.Number),
        GID: Schema.optional(Schema.Number),
      }),
    ),
    Network: Schema.Struct({
      Type: Schema.String,
    }),
    Linux: Schema.Struct({
      Capabilities: Schema.Array(Schema.String),
      AllowAllDevices: Schema.Boolean,
      Devices: Schema.Array(
        Schema.Struct({
          Name: Schema.String,
          Description: Schema.String,
          Settable: Schema.Array(Schema.String),
          Path: Schema.String,
        }),
      ),
    }),
    PropagatedMount: Schema.String,
    IpcHost: Schema.Boolean,
    PidHost: Schema.Boolean,
    Mounts: Schema.Array(
      Schema.Struct({
        Name: Schema.String,
        Description: Schema.String,
        Settable: Schema.Array(Schema.String),
        Source: Schema.String,
        Destination: Schema.String,
        Type: Schema.String,
        Options: Schema.Array(Schema.String),
      }),
    ),
    Env: Schema.Array(
      Schema.Struct({
        Name: Schema.String,
        Description: Schema.String,
        Settable: Schema.Array(Schema.String),
        Value: Schema.String,
      }),
    ),
    Args: Schema.Struct({
      Name: Schema.String,
      Description: Schema.String,
      Settable: Schema.Array(Schema.String),
      Value: Schema.Array(Schema.String),
    }),
    rootfs: Schema.optional(
      Schema.Struct({
        type: Schema.optional(Schema.String),
        diff_ids: Schema.optional(Schema.Array(Schema.String)),
      }),
    ),
  }),
});
export type PluginDeleteOutput = typeof PluginDeleteOutput.Type;

// The operation
/**
 * Remove a plugin
 *
 * @param name - The name of the plugin. The `:latest` tag is optional, and is the
default if omitted.

 * @param force - Disable the plugin before removing. This may result in issues if the
plugin is in use by a container.

 */
export const PluginDelete = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: PluginDeleteInput,
  outputSchema: PluginDeleteOutput,
  errors: [NotFound] as const,
}));
