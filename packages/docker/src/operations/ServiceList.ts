import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const ServiceListInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  filters: Schema.optional(Schema.String),
  status: Schema.optional(Schema.Boolean),
}).pipe(T.Http({ method: "GET", path: "/services" }));
export type ServiceListInput = typeof ServiceListInput.Type;

// Output Schema
export const ServiceListOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Array(
  Schema.Struct({
    ID: Schema.optional(Schema.String),
    Version: Schema.optional(
      Schema.Struct({
        Index: Schema.optional(Schema.Number),
      }),
    ),
    CreatedAt: Schema.optional(Schema.String),
    UpdatedAt: Schema.optional(Schema.String),
    Spec: Schema.optional(
      Schema.Struct({
        Name: Schema.optional(Schema.String),
        Labels: Schema.optional(Schema.Record(Schema.String, Schema.String)),
        TaskTemplate: Schema.optional(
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
                          ReadOnlyForceRecursive: Schema.optional(
                            Schema.Boolean,
                          ),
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
        Mode: Schema.optional(
          Schema.Struct({
            Replicated: Schema.optional(
              Schema.Struct({
                Replicas: Schema.optional(Schema.Number),
              }),
            ),
            Global: Schema.optional(Schema.Unknown),
            ReplicatedJob: Schema.optional(
              Schema.Struct({
                MaxConcurrent: Schema.optional(Schema.Number),
                TotalCompletions: Schema.optional(Schema.Number),
              }),
            ),
            GlobalJob: Schema.optional(Schema.Unknown),
          }),
        ),
        UpdateConfig: Schema.optional(
          Schema.Struct({
            Parallelism: Schema.optional(Schema.Number),
            Delay: Schema.optional(Schema.Number),
            FailureAction: Schema.optional(
              Schema.Literals(["continue", "pause", "rollback"]),
            ),
            Monitor: Schema.optional(Schema.Number),
            MaxFailureRatio: Schema.optional(Schema.Number),
            Order: Schema.optional(
              Schema.Literals(["stop-first", "start-first"]),
            ),
          }),
        ),
        RollbackConfig: Schema.optional(
          Schema.Struct({
            Parallelism: Schema.optional(Schema.Number),
            Delay: Schema.optional(Schema.Number),
            FailureAction: Schema.optional(
              Schema.Literals(["continue", "pause"]),
            ),
            Monitor: Schema.optional(Schema.Number),
            MaxFailureRatio: Schema.optional(Schema.Number),
            Order: Schema.optional(
              Schema.Literals(["stop-first", "start-first"]),
            ),
          }),
        ),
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
        EndpointSpec: Schema.optional(
          Schema.Struct({
            Mode: Schema.optional(Schema.Literals(["vip", "dnsrr"])),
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
    Endpoint: Schema.optional(
      Schema.Struct({
        Spec: Schema.optional(
          Schema.Struct({
            Mode: Schema.optional(Schema.Literals(["vip", "dnsrr"])),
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
        VirtualIPs: Schema.optional(
          Schema.Array(
            Schema.Struct({
              NetworkID: Schema.optional(Schema.String),
              Addr: Schema.optional(Schema.String),
            }),
          ),
        ),
      }),
    ),
    UpdateStatus: Schema.optional(
      Schema.Struct({
        State: Schema.optional(
          Schema.Literals(["updating", "paused", "completed"]),
        ),
        StartedAt: Schema.optional(Schema.String),
        CompletedAt: Schema.optional(Schema.String),
        Message: Schema.optional(Schema.String),
      }),
    ),
    ServiceStatus: Schema.optional(
      Schema.Struct({
        RunningTasks: Schema.optional(Schema.Number),
        DesiredTasks: Schema.optional(Schema.Number),
        CompletedTasks: Schema.optional(Schema.Number),
      }),
    ),
    JobStatus: Schema.optional(
      Schema.Struct({
        JobIteration: Schema.optional(
          Schema.Struct({
            Index: Schema.optional(Schema.Number),
          }),
        ),
        LastExecution: Schema.optional(Schema.String),
      }),
    ),
  }),
);
export type ServiceListOutput = typeof ServiceListOutput.Type;

// The operation
/**
 * List services
 *
 * @param filters - A JSON encoded value of the filters (a `map[string][]string`) to
process on the services list.

Available filters:

- `id=<service id>`
- `label=<service label>`
- `mode=["replicated"|"global"]`
- `name=<service name>`

 * @param status - Include service status, with count of running and desired tasks.

 */
export const ServiceList = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ServiceListInput,
  outputSchema: ServiceListOutput,
}));
