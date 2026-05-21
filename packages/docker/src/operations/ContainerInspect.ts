import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ContainerInspectInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
  size: Schema.optional(Schema.Boolean),
}).pipe(T.Http({ method: "GET", path: "/containers/{id}/json" }));
export type ContainerInspectInput = typeof ContainerInspectInput.Type;

// Output Schema
export const ContainerInspectOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct(
  {
    Id: Schema.optional(Schema.String),
    Created: Schema.optional(Schema.String),
    Path: Schema.optional(Schema.String),
    Args: Schema.optional(Schema.Array(Schema.String)),
    State: Schema.optional(
      Schema.NullOr(
        Schema.Struct({
          Status: Schema.optional(
            Schema.Literals([
              "created",
              "running",
              "paused",
              "restarting",
              "removing",
              "exited",
              "dead",
            ]),
          ),
          Running: Schema.optional(Schema.Boolean),
          Paused: Schema.optional(Schema.Boolean),
          Restarting: Schema.optional(Schema.Boolean),
          OOMKilled: Schema.optional(Schema.Boolean),
          Dead: Schema.optional(Schema.Boolean),
          Pid: Schema.optional(Schema.Number),
          ExitCode: Schema.optional(Schema.Number),
          Error: Schema.optional(Schema.String),
          StartedAt: Schema.optional(Schema.String),
          FinishedAt: Schema.optional(Schema.String),
          Health: Schema.optional(
            Schema.NullOr(
              Schema.Struct({
                Status: Schema.optional(
                  Schema.Literals(["none", "starting", "healthy", "unhealthy"]),
                ),
                FailingStreak: Schema.optional(Schema.Number),
                Log: Schema.optional(
                  Schema.Array(
                    Schema.NullOr(
                      Schema.Struct({
                        Start: Schema.optional(Schema.String),
                        End: Schema.optional(Schema.String),
                        ExitCode: Schema.optional(Schema.Number),
                        Output: Schema.optional(Schema.String),
                      }),
                    ),
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
    Image: Schema.optional(Schema.String),
    ResolvConfPath: Schema.optional(Schema.String),
    HostnamePath: Schema.optional(Schema.String),
    HostsPath: Schema.optional(Schema.String),
    LogPath: Schema.optional(Schema.String),
    Name: Schema.optional(Schema.String),
    RestartCount: Schema.optional(Schema.Number),
    Driver: Schema.optional(Schema.String),
    Platform: Schema.optional(Schema.String),
    MountLabel: Schema.optional(Schema.String),
    ProcessLabel: Schema.optional(Schema.String),
    AppArmorProfile: Schema.optional(Schema.String),
    ExecIDs: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    HostConfig: Schema.optional(
      Schema.Struct({
        CpuShares: Schema.optional(Schema.Number),
        Memory: Schema.optional(Schema.Number),
        CgroupParent: Schema.optional(Schema.String),
        BlkioWeight: Schema.optional(Schema.Number),
        BlkioWeightDevice: Schema.optional(
          Schema.Array(
            Schema.Struct({
              Path: Schema.optional(Schema.String),
              Weight: Schema.optional(Schema.Number),
            }),
          ),
        ),
        BlkioDeviceReadBps: Schema.optional(
          Schema.Array(
            Schema.Struct({
              Path: Schema.optional(Schema.String),
              Rate: Schema.optional(Schema.Number),
            }),
          ),
        ),
        BlkioDeviceWriteBps: Schema.optional(
          Schema.Array(
            Schema.Struct({
              Path: Schema.optional(Schema.String),
              Rate: Schema.optional(Schema.Number),
            }),
          ),
        ),
        BlkioDeviceReadIOps: Schema.optional(
          Schema.Array(
            Schema.Struct({
              Path: Schema.optional(Schema.String),
              Rate: Schema.optional(Schema.Number),
            }),
          ),
        ),
        BlkioDeviceWriteIOps: Schema.optional(
          Schema.Array(
            Schema.Struct({
              Path: Schema.optional(Schema.String),
              Rate: Schema.optional(Schema.Number),
            }),
          ),
        ),
        CpuPeriod: Schema.optional(Schema.Number),
        CpuQuota: Schema.optional(Schema.Number),
        CpuRealtimePeriod: Schema.optional(Schema.Number),
        CpuRealtimeRuntime: Schema.optional(Schema.Number),
        CpusetCpus: Schema.optional(Schema.String),
        CpusetMems: Schema.optional(Schema.String),
        Devices: Schema.optional(
          Schema.Array(
            Schema.Struct({
              PathOnHost: Schema.optional(Schema.String),
              PathInContainer: Schema.optional(Schema.String),
              CgroupPermissions: Schema.optional(Schema.String),
            }),
          ),
        ),
        DeviceCgroupRules: Schema.optional(Schema.Array(Schema.String)),
        DeviceRequests: Schema.optional(
          Schema.Array(
            Schema.Struct({
              Driver: Schema.optional(Schema.String),
              Count: Schema.optional(Schema.Number),
              DeviceIDs: Schema.optional(Schema.Array(Schema.String)),
              Capabilities: Schema.optional(
                Schema.Array(Schema.Array(Schema.String)),
              ),
              Options: Schema.optional(
                Schema.Record(Schema.String, Schema.String),
              ),
            }),
          ),
        ),
        KernelMemoryTCP: Schema.optional(Schema.Number),
        MemoryReservation: Schema.optional(Schema.Number),
        MemorySwap: Schema.optional(Schema.Number),
        MemorySwappiness: Schema.optional(Schema.Number),
        NanoCpus: Schema.optional(Schema.Number),
        OomKillDisable: Schema.optional(Schema.Boolean),
        Init: Schema.optional(Schema.NullOr(Schema.Boolean)),
        PidsLimit: Schema.optional(Schema.NullOr(Schema.Number)),
        Ulimits: Schema.optional(
          Schema.Array(
            Schema.Struct({
              Name: Schema.optional(Schema.String),
              Soft: Schema.optional(Schema.Number),
              Hard: Schema.optional(Schema.Number),
            }),
          ),
        ),
        CpuCount: Schema.optional(Schema.Number),
        CpuPercent: Schema.optional(Schema.Number),
        IOMaximumIOps: Schema.optional(Schema.Number),
        IOMaximumBandwidth: Schema.optional(Schema.Number),
        Binds: Schema.optional(Schema.Array(Schema.String)),
        ContainerIDFile: Schema.optional(Schema.String),
        LogConfig: Schema.optional(
          Schema.Struct({
            Type: Schema.optional(
              Schema.Literals([
                "json-file",
                "syslog",
                "journald",
                "gelf",
                "fluentd",
                "awslogs",
                "splunk",
                "etwlogs",
                "none",
              ]),
            ),
            Config: Schema.optional(
              Schema.Record(Schema.String, Schema.String),
            ),
          }),
        ),
        NetworkMode: Schema.optional(Schema.String),
        PortBindings: Schema.optional(
          Schema.Record(
            Schema.String,
            Schema.NullOr(
              Schema.Array(
                Schema.Struct({
                  HostIp: Schema.optional(Schema.String),
                  HostPort: Schema.optional(Schema.String),
                }),
              ),
            ),
          ),
        ),
        RestartPolicy: Schema.optional(
          Schema.Struct({
            Name: Schema.optional(
              Schema.Literals([
                "",
                "no",
                "always",
                "unless-stopped",
                "on-failure",
              ]),
            ),
            MaximumRetryCount: Schema.optional(Schema.Number),
          }),
        ),
        AutoRemove: Schema.optional(Schema.Boolean),
        VolumeDriver: Schema.optional(Schema.String),
        VolumesFrom: Schema.optional(Schema.Array(Schema.String)),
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
        ConsoleSize: Schema.optional(
          Schema.NullOr(Schema.Array(Schema.Number)),
        ),
        Annotations: Schema.optional(
          Schema.Record(Schema.String, Schema.String),
        ),
        CapAdd: Schema.optional(Schema.Array(Schema.String)),
        CapDrop: Schema.optional(Schema.Array(Schema.String)),
        CgroupnsMode: Schema.optional(Schema.Literals(["private", "host"])),
        Dns: Schema.optional(Schema.Array(Schema.String)),
        DnsOptions: Schema.optional(Schema.Array(Schema.String)),
        DnsSearch: Schema.optional(Schema.Array(Schema.String)),
        ExtraHosts: Schema.optional(Schema.Array(Schema.String)),
        GroupAdd: Schema.optional(Schema.Array(Schema.String)),
        IpcMode: Schema.optional(Schema.String),
        Cgroup: Schema.optional(Schema.String),
        Links: Schema.optional(Schema.Array(Schema.String)),
        OomScoreAdj: Schema.optional(Schema.Number),
        PidMode: Schema.optional(Schema.String),
        Privileged: Schema.optional(Schema.Boolean),
        PublishAllPorts: Schema.optional(Schema.Boolean),
        ReadonlyRootfs: Schema.optional(Schema.Boolean),
        SecurityOpt: Schema.optional(Schema.Array(Schema.String)),
        StorageOpt: Schema.optional(
          Schema.Record(Schema.String, Schema.String),
        ),
        Tmpfs: Schema.optional(Schema.Record(Schema.String, Schema.String)),
        UTSMode: Schema.optional(Schema.String),
        UsernsMode: Schema.optional(Schema.String),
        ShmSize: Schema.optional(Schema.Number),
        Sysctls: Schema.optional(Schema.Record(Schema.String, Schema.String)),
        Runtime: Schema.optional(Schema.String),
        Isolation: Schema.optional(
          Schema.Literals(["default", "process", "hyperv"]),
        ),
        MaskedPaths: Schema.optional(Schema.Array(Schema.String)),
        ReadonlyPaths: Schema.optional(Schema.Array(Schema.String)),
      }),
    ),
    GraphDriver: Schema.optional(
      Schema.Struct({
        Name: Schema.String,
        Data: Schema.Record(Schema.String, Schema.String),
      }),
    ),
    SizeRw: Schema.optional(Schema.Number),
    SizeRootFs: Schema.optional(Schema.Number),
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
    Config: Schema.optional(
      Schema.Struct({
        Hostname: Schema.optional(Schema.String),
        Domainname: Schema.optional(Schema.String),
        User: Schema.optional(Schema.String),
        AttachStdin: Schema.optional(Schema.Boolean),
        AttachStdout: Schema.optional(Schema.Boolean),
        AttachStderr: Schema.optional(Schema.Boolean),
        ExposedPorts: Schema.optional(
          Schema.NullOr(
            Schema.Record(Schema.String, Schema.Literals(["[object Object]"])),
          ),
        ),
        Tty: Schema.optional(Schema.Boolean),
        OpenStdin: Schema.optional(Schema.Boolean),
        StdinOnce: Schema.optional(Schema.Boolean),
        Env: Schema.optional(Schema.Array(Schema.String)),
        Cmd: Schema.optional(Schema.Array(Schema.String)),
        Healthcheck: Schema.optional(
          Schema.Struct({
            Test: Schema.optional(Schema.Array(Schema.String)),
            Interval: Schema.optional(Schema.Number),
            Timeout: Schema.optional(Schema.Number),
            Retries: Schema.optional(Schema.Number),
            StartPeriod: Schema.optional(Schema.Number),
            StartInterval: Schema.optional(Schema.Number),
          }),
        ),
        ArgsEscaped: Schema.optional(Schema.NullOr(Schema.Boolean)),
        Image: Schema.optional(Schema.String),
        Volumes: Schema.optional(
          Schema.Record(Schema.String, Schema.Literals(["[object Object]"])),
        ),
        WorkingDir: Schema.optional(Schema.String),
        Entrypoint: Schema.optional(Schema.Array(Schema.String)),
        NetworkDisabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
        MacAddress: Schema.optional(Schema.NullOr(Schema.String)),
        OnBuild: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
        Labels: Schema.optional(Schema.Record(Schema.String, Schema.String)),
        StopSignal: Schema.optional(Schema.NullOr(Schema.String)),
        StopTimeout: Schema.optional(Schema.NullOr(Schema.Number)),
        Shell: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
      }),
    ),
    NetworkSettings: Schema.optional(
      Schema.Struct({
        Bridge: Schema.optional(Schema.String),
        SandboxID: Schema.optional(Schema.String),
        HairpinMode: Schema.optional(Schema.Boolean),
        LinkLocalIPv6Address: Schema.optional(Schema.String),
        LinkLocalIPv6PrefixLen: Schema.optional(Schema.Number),
        Ports: Schema.optional(
          Schema.Record(
            Schema.String,
            Schema.NullOr(
              Schema.Array(
                Schema.Struct({
                  HostIp: Schema.optional(Schema.String),
                  HostPort: Schema.optional(Schema.String),
                }),
              ),
            ),
          ),
        ),
        SandboxKey: Schema.optional(Schema.String),
        SecondaryIPAddresses: Schema.optional(
          Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                Addr: Schema.optional(Schema.String),
                PrefixLen: Schema.optional(Schema.Number),
              }),
            ),
          ),
        ),
        SecondaryIPv6Addresses: Schema.optional(
          Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                Addr: Schema.optional(Schema.String),
                PrefixLen: Schema.optional(Schema.Number),
              }),
            ),
          ),
        ),
        EndpointID: Schema.optional(Schema.String),
        Gateway: Schema.optional(Schema.String),
        GlobalIPv6Address: Schema.optional(Schema.String),
        GlobalIPv6PrefixLen: Schema.optional(Schema.Number),
        IPAddress: Schema.optional(Schema.String),
        IPPrefixLen: Schema.optional(Schema.Number),
        IPv6Gateway: Schema.optional(Schema.String),
        MacAddress: Schema.optional(Schema.String),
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
  },
);
export type ContainerInspectOutput = typeof ContainerInspectOutput.Type;

// The operation
/**
 * Inspect a container
 *
 * Return low-level information about a container.
 *
 * @param id - ID or name of the container
 * @param size - Return the size of container as fields `SizeRw` and `SizeRootFs`
 */
export const ContainerInspect = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ContainerInspectInput,
  outputSchema: ContainerInspectOutput,
  errors: [NotFound] as const,
}));
