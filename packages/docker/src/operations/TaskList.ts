import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const TaskListInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  filters: Schema.optional(Schema.String),
}).pipe(T.Http({ method: "GET", path: "/tasks" }));
export type TaskListInput = typeof TaskListInput.Type;

// Output Schema
export const TaskListOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Array(
  Schema.Struct({
    ID: Schema.optional(Schema.String),
    Version: Schema.optional(
      Schema.Struct({
        Index: Schema.optional(Schema.Number),
      }),
    ),
    CreatedAt: Schema.optional(Schema.String),
    UpdatedAt: Schema.optional(Schema.String),
    Name: Schema.optional(Schema.String),
    Labels: Schema.optional(Schema.Record(Schema.String, Schema.String)),
    Spec: Schema.optional(
      Schema.Struct({
        PluginSpec: Schema.optional(
          Schema.Struct({
            Name: Schema.optional(Schema.String),
            Remote: Schema.optional(Schema.String),
            Disabled: Schema.optional(Schema.Boolean),
            PluginPrivilege: Schema.optional(
              Schema.Array(
                Schema.Struct({
                  Name: Schema.optional(Schema.String),
                  Description: Schema.optional(Schema.String),
                  Value: Schema.optional(Schema.Array(Schema.String)),
                }),
              ),
            ),
          }),
        ),
        ContainerSpec: Schema.optional(
          Schema.Struct({
            Image: Schema.optional(Schema.String),
            Labels: Schema.optional(
              Schema.Record(Schema.String, Schema.String),
            ),
            Command: Schema.optional(Schema.Array(Schema.String)),
            Args: Schema.optional(Schema.Array(Schema.String)),
            Hostname: Schema.optional(Schema.String),
            Env: Schema.optional(Schema.Array(Schema.String)),
            Dir: Schema.optional(Schema.String),
            User: Schema.optional(Schema.String),
            Groups: Schema.optional(Schema.Array(Schema.String)),
            Privileges: Schema.optional(
              Schema.Struct({
                CredentialSpec: Schema.optional(
                  Schema.Struct({
                    Config: Schema.optional(Schema.String),
                    File: Schema.optional(Schema.String),
                    Registry: Schema.optional(Schema.String),
                  }),
                ),
                SELinuxContext: Schema.optional(
                  Schema.Struct({
                    Disable: Schema.optional(Schema.Boolean),
                    User: Schema.optional(Schema.String),
                    Role: Schema.optional(Schema.String),
                    Type: Schema.optional(Schema.String),
                    Level: Schema.optional(Schema.String),
                  }),
                ),
                Seccomp: Schema.optional(
                  Schema.Struct({
                    Mode: Schema.optional(
                      Schema.Literals(["default", "unconfined", "custom"]),
                    ),
                    Profile: Schema.optional(Schema.String),
                  }),
                ),
                AppArmor: Schema.optional(
                  Schema.Struct({
                    Mode: Schema.optional(
                      Schema.Literals(["default", "disabled"]),
                    ),
                  }),
                ),
                NoNewPrivileges: Schema.optional(Schema.Boolean),
              }),
            ),
            TTY: Schema.optional(Schema.Boolean),
            OpenStdin: Schema.optional(Schema.Boolean),
            ReadOnly: Schema.optional(Schema.Boolean),
            Mounts: Schema.optional(
              Schema.Array(
                Schema.Struct({
                  Target: Schema.optional(Schema.String),
                  Source: Schema.optional(Schema.String),
                  Type: Schema.optional(
                    Schema.Literals([
                      "bind",
                      "volume",
                      "tmpfs",
                      "npipe",
                      "cluster",
                    ]),
                  ),
                  ReadOnly: Schema.optional(Schema.Boolean),
                  Consistency: Schema.optional(Schema.String),
                  BindOptions: Schema.optional(
                    Schema.Struct({
                      Propagation: Schema.optional(
                        Schema.Literals([
                          "private",
                          "rprivate",
                          "shared",
                          "rshared",
                          "slave",
                          "rslave",
                        ]),
                      ),
                      NonRecursive: Schema.optional(Schema.Boolean),
                      CreateMountpoint: Schema.optional(Schema.Boolean),
                      ReadOnlyNonRecursive: Schema.optional(Schema.Boolean),
                      ReadOnlyForceRecursive: Schema.optional(Schema.Boolean),
                    }),
                  ),
                  VolumeOptions: Schema.optional(
                    Schema.Struct({
                      NoCopy: Schema.optional(Schema.Boolean),
                      Labels: Schema.optional(
                        Schema.Record(Schema.String, Schema.String),
                      ),
                      DriverConfig: Schema.optional(
                        Schema.Struct({
                          Name: Schema.optional(Schema.String),
                          Options: Schema.optional(
                            Schema.Record(Schema.String, Schema.String),
                          ),
                        }),
                      ),
                      Subpath: Schema.optional(Schema.String),
                    }),
                  ),
                  TmpfsOptions: Schema.optional(
                    Schema.Struct({
                      SizeBytes: Schema.optional(Schema.Number),
                      Mode: Schema.optional(Schema.Number),
                    }),
                  ),
                }),
              ),
            ),
            StopSignal: Schema.optional(Schema.String),
            StopGracePeriod: Schema.optional(Schema.Number),
            HealthCheck: Schema.optional(
              Schema.Struct({
                Test: Schema.optional(Schema.Array(Schema.String)),
                Interval: Schema.optional(Schema.Number),
                Timeout: Schema.optional(Schema.Number),
                Retries: Schema.optional(Schema.Number),
                StartPeriod: Schema.optional(Schema.Number),
                StartInterval: Schema.optional(Schema.Number),
              }),
            ),
            Hosts: Schema.optional(Schema.Array(Schema.String)),
            DNSConfig: Schema.optional(
              Schema.Struct({
                Nameservers: Schema.optional(Schema.Array(Schema.String)),
                Search: Schema.optional(Schema.Array(Schema.String)),
                Options: Schema.optional(Schema.Array(Schema.String)),
              }),
            ),
            Secrets: Schema.optional(
              Schema.Array(
                Schema.Struct({
                  File: Schema.optional(
                    Schema.Struct({
                      Name: Schema.optional(Schema.String),
                      UID: Schema.optional(Schema.String),
                      GID: Schema.optional(Schema.String),
                      Mode: Schema.optional(Schema.Number),
                    }),
                  ),
                  SecretID: Schema.optional(Schema.String),
                  SecretName: Schema.optional(Schema.String),
                }),
              ),
            ),
            Configs: Schema.optional(
              Schema.Array(
                Schema.Struct({
                  File: Schema.optional(
                    Schema.Struct({
                      Name: Schema.optional(Schema.String),
                      UID: Schema.optional(Schema.String),
                      GID: Schema.optional(Schema.String),
                      Mode: Schema.optional(Schema.Number),
                    }),
                  ),
                  Runtime: Schema.optional(Schema.Unknown),
                  ConfigID: Schema.optional(Schema.String),
                  ConfigName: Schema.optional(Schema.String),
                }),
              ),
            ),
            Isolation: Schema.optional(
              Schema.Literals(["default", "process", "hyperv"]),
            ),
            Init: Schema.optional(Schema.NullOr(Schema.Boolean)),
            Sysctls: Schema.optional(
              Schema.Record(Schema.String, Schema.String),
            ),
            CapabilityAdd: Schema.optional(Schema.Array(Schema.String)),
            CapabilityDrop: Schema.optional(Schema.Array(Schema.String)),
            Ulimits: Schema.optional(
              Schema.Array(
                Schema.Struct({
                  Name: Schema.optional(Schema.String),
                  Soft: Schema.optional(Schema.Number),
                  Hard: Schema.optional(Schema.Number),
                }),
              ),
            ),
          }),
        ),
        NetworkAttachmentSpec: Schema.optional(
          Schema.Struct({
            ContainerID: Schema.optional(Schema.String),
          }),
        ),
        Resources: Schema.optional(
          Schema.Struct({
            Limits: Schema.optional(
              Schema.Struct({
                NanoCPUs: Schema.optional(Schema.Number),
                MemoryBytes: Schema.optional(Schema.Number),
                Pids: Schema.optional(Schema.Number),
              }),
            ),
            Reservations: Schema.optional(
              Schema.Struct({
                NanoCPUs: Schema.optional(Schema.Number),
                MemoryBytes: Schema.optional(Schema.Number),
                GenericResources: Schema.optional(
                  Schema.Array(
                    Schema.Struct({
                      NamedResourceSpec: Schema.optional(
                        Schema.Struct({
                          Kind: Schema.optional(Schema.String),
                          Value: Schema.optional(Schema.String),
                        }),
                      ),
                      DiscreteResourceSpec: Schema.optional(
                        Schema.Struct({
                          Kind: Schema.optional(Schema.String),
                          Value: Schema.optional(Schema.Number),
                        }),
                      ),
                    }),
                  ),
                ),
              }),
            ),
          }),
        ),
        RestartPolicy: Schema.optional(
          Schema.Struct({
            Condition: Schema.optional(
              Schema.Literals(["none", "on-failure", "any"]),
            ),
            Delay: Schema.optional(Schema.Number),
            MaxAttempts: Schema.optional(Schema.Number),
            Window: Schema.optional(Schema.Number),
          }),
        ),
        Placement: Schema.optional(
          Schema.Struct({
            Constraints: Schema.optional(Schema.Array(Schema.String)),
            Preferences: Schema.optional(
              Schema.Array(
                Schema.Struct({
                  Spread: Schema.optional(
                    Schema.Struct({
                      SpreadDescriptor: Schema.optional(Schema.String),
                    }),
                  ),
                }),
              ),
            ),
            MaxReplicas: Schema.optional(Schema.Number),
            Platforms: Schema.optional(
              Schema.Array(
                Schema.Struct({
                  Architecture: Schema.optional(Schema.String),
                  OS: Schema.optional(Schema.String),
                }),
              ),
            ),
          }),
        ),
        ForceUpdate: Schema.optional(Schema.Number),
        Runtime: Schema.optional(Schema.String),
        Networks: Schema.optional(
          Schema.Array(
            Schema.Struct({
              Target: Schema.optional(Schema.String),
              Aliases: Schema.optional(Schema.Array(Schema.String)),
              DriverOpts: Schema.optional(
                Schema.Record(Schema.String, Schema.String),
              ),
            }),
          ),
        ),
        LogDriver: Schema.optional(
          Schema.Struct({
            Name: Schema.optional(Schema.String),
            Options: Schema.optional(
              Schema.Record(Schema.String, Schema.String),
            ),
          }),
        ),
      }),
    ),
    ServiceID: Schema.optional(Schema.String),
    Slot: Schema.optional(Schema.Number),
    NodeID: Schema.optional(Schema.String),
    AssignedGenericResources: Schema.optional(
      Schema.Array(
        Schema.Struct({
          NamedResourceSpec: Schema.optional(
            Schema.Struct({
              Kind: Schema.optional(Schema.String),
              Value: Schema.optional(Schema.String),
            }),
          ),
          DiscreteResourceSpec: Schema.optional(
            Schema.Struct({
              Kind: Schema.optional(Schema.String),
              Value: Schema.optional(Schema.Number),
            }),
          ),
        }),
      ),
    ),
    Status: Schema.optional(
      Schema.Struct({
        Timestamp: Schema.optional(Schema.String),
        State: Schema.optional(
          Schema.Literals([
            "new",
            "allocated",
            "pending",
            "assigned",
            "accepted",
            "preparing",
            "ready",
            "starting",
            "running",
            "complete",
            "shutdown",
            "failed",
            "rejected",
            "remove",
            "orphaned",
          ]),
        ),
        Message: Schema.optional(Schema.String),
        Err: Schema.optional(Schema.String),
        ContainerStatus: Schema.optional(
          Schema.Struct({
            ContainerID: Schema.optional(Schema.String),
            PID: Schema.optional(Schema.Number),
            ExitCode: Schema.optional(Schema.Number),
          }),
        ),
        PortStatus: Schema.optional(
          Schema.Struct({
            Ports: Schema.optional(
              Schema.Array(
                Schema.Struct({
                  Name: Schema.optional(Schema.String),
                  Protocol: Schema.optional(
                    Schema.Literals(["tcp", "udp", "sctp"]),
                  ),
                  TargetPort: Schema.optional(Schema.Number),
                  PublishedPort: Schema.optional(Schema.Number),
                  PublishMode: Schema.optional(
                    Schema.Literals(["ingress", "host"]),
                  ),
                }),
              ),
            ),
          }),
        ),
      }),
    ),
    DesiredState: Schema.optional(
      Schema.Literals([
        "new",
        "allocated",
        "pending",
        "assigned",
        "accepted",
        "preparing",
        "ready",
        "starting",
        "running",
        "complete",
        "shutdown",
        "failed",
        "rejected",
        "remove",
        "orphaned",
      ]),
    ),
    JobIteration: Schema.optional(
      Schema.Struct({
        Index: Schema.optional(Schema.Number),
      }),
    ),
  }),
);
export type TaskListOutput = typeof TaskListOutput.Type;

// The operation
/**
 * List tasks
 *
 * @param filters - A JSON encoded value of the filters (a `map[string][]string`) to
process on the tasks list.

Available filters:

- `desired-state=(running | shutdown | accepted)`
- `id=<task id>`
- `label=key` or `label="key=value"`
- `name=<task name>`
- `node=<node id or name>`
- `service=<service name>`

 */
export const TaskList = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: TaskListInput,
  outputSchema: TaskListOutput,
}));
