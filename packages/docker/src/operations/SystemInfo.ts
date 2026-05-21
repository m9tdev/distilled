import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";

// Input Schema
export const SystemInfoInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct(
  {},
).pipe(T.Http({ method: "GET", path: "/info" }));
export type SystemInfoInput = typeof SystemInfoInput.Type;

// Output Schema
export const SystemInfoOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  ID: Schema.optional(Schema.String),
  Containers: Schema.optional(Schema.Number),
  ContainersRunning: Schema.optional(Schema.Number),
  ContainersPaused: Schema.optional(Schema.Number),
  ContainersStopped: Schema.optional(Schema.Number),
  Images: Schema.optional(Schema.Number),
  Driver: Schema.optional(Schema.String),
  DriverStatus: Schema.optional(Schema.Array(Schema.Array(Schema.String))),
  DockerRootDir: Schema.optional(Schema.String),
  Plugins: Schema.optional(
    Schema.Struct({
      Volume: Schema.optional(Schema.Array(Schema.String)),
      Network: Schema.optional(Schema.Array(Schema.String)),
      Authorization: Schema.optional(Schema.Array(Schema.String)),
      Log: Schema.optional(Schema.Array(Schema.String)),
    }),
  ),
  MemoryLimit: Schema.optional(Schema.Boolean),
  SwapLimit: Schema.optional(Schema.Boolean),
  KernelMemoryTCP: Schema.optional(Schema.Boolean),
  CpuCfsPeriod: Schema.optional(Schema.Boolean),
  CpuCfsQuota: Schema.optional(Schema.Boolean),
  CPUShares: Schema.optional(Schema.Boolean),
  CPUSet: Schema.optional(Schema.Boolean),
  PidsLimit: Schema.optional(Schema.Boolean),
  OomKillDisable: Schema.optional(Schema.Boolean),
  IPv4Forwarding: Schema.optional(Schema.Boolean),
  BridgeNfIptables: Schema.optional(Schema.Boolean),
  BridgeNfIp6tables: Schema.optional(Schema.Boolean),
  Debug: Schema.optional(Schema.Boolean),
  NFd: Schema.optional(Schema.Number),
  NGoroutines: Schema.optional(Schema.Number),
  SystemTime: Schema.optional(Schema.String),
  LoggingDriver: Schema.optional(Schema.String),
  CgroupDriver: Schema.optional(
    Schema.Literals(["cgroupfs", "systemd", "none"]),
  ),
  CgroupVersion: Schema.optional(Schema.Literals(["1", "2"])),
  NEventsListener: Schema.optional(Schema.Number),
  KernelVersion: Schema.optional(Schema.String),
  OperatingSystem: Schema.optional(Schema.String),
  OSVersion: Schema.optional(Schema.String),
  OSType: Schema.optional(Schema.String),
  Architecture: Schema.optional(Schema.String),
  NCPU: Schema.optional(Schema.Number),
  MemTotal: Schema.optional(Schema.Number),
  IndexServerAddress: Schema.optional(Schema.String),
  RegistryConfig: Schema.optional(
    Schema.NullOr(
      Schema.Struct({
        AllowNondistributableArtifactsCIDRs: Schema.optional(
          Schema.Array(Schema.String),
        ),
        AllowNondistributableArtifactsHostnames: Schema.optional(
          Schema.Array(Schema.String),
        ),
        InsecureRegistryCIDRs: Schema.optional(Schema.Array(Schema.String)),
        IndexConfigs: Schema.optional(
          Schema.Record(
            Schema.String,
            Schema.NullOr(
              Schema.Struct({
                Name: Schema.optional(Schema.String),
                Mirrors: Schema.optional(Schema.Array(Schema.String)),
                Secure: Schema.optional(Schema.Boolean),
                Official: Schema.optional(Schema.Boolean),
              }),
            ),
          ),
        ),
        Mirrors: Schema.optional(Schema.Array(Schema.String)),
      }),
    ),
  ),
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
  HttpProxy: Schema.optional(Schema.String),
  HttpsProxy: Schema.optional(Schema.String),
  NoProxy: Schema.optional(Schema.String),
  Name: Schema.optional(Schema.String),
  Labels: Schema.optional(Schema.Array(Schema.String)),
  ExperimentalBuild: Schema.optional(Schema.Boolean),
  ServerVersion: Schema.optional(Schema.String),
  Runtimes: Schema.optional(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        path: Schema.optional(Schema.String),
        runtimeArgs: Schema.optional(
          Schema.NullOr(Schema.Array(Schema.String)),
        ),
        status: Schema.optional(
          Schema.NullOr(Schema.Record(Schema.String, Schema.String)),
        ),
      }),
    ),
  ),
  DefaultRuntime: Schema.optional(Schema.String),
  Swarm: Schema.optional(
    Schema.Struct({
      NodeID: Schema.optional(Schema.String),
      NodeAddr: Schema.optional(Schema.String),
      LocalNodeState: Schema.optional(
        Schema.Literals([
          "",
          "inactive",
          "pending",
          "active",
          "error",
          "locked",
        ]),
      ),
      ControlAvailable: Schema.optional(Schema.Boolean),
      Error: Schema.optional(Schema.String),
      RemoteManagers: Schema.optional(
        Schema.NullOr(
          Schema.Array(
            Schema.Struct({
              NodeID: Schema.optional(Schema.String),
              Addr: Schema.optional(Schema.String),
            }),
          ),
        ),
      ),
      Nodes: Schema.optional(Schema.NullOr(Schema.Number)),
      Managers: Schema.optional(Schema.NullOr(Schema.Number)),
      Cluster: Schema.optional(
        Schema.NullOr(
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
                Labels: Schema.optional(
                  Schema.Record(Schema.String, Schema.String),
                ),
                Orchestration: Schema.optional(
                  Schema.NullOr(
                    Schema.Struct({
                      TaskHistoryRetentionLimit: Schema.optional(Schema.Number),
                    }),
                  ),
                ),
                Raft: Schema.optional(
                  Schema.Struct({
                    SnapshotInterval: Schema.optional(Schema.Number),
                    KeepOldSnapshots: Schema.optional(Schema.Number),
                    LogEntriesForSlowFollowers: Schema.optional(Schema.Number),
                    ElectionTick: Schema.optional(Schema.Number),
                    HeartbeatTick: Schema.optional(Schema.Number),
                  }),
                ),
                Dispatcher: Schema.optional(
                  Schema.NullOr(
                    Schema.Struct({
                      HeartbeatPeriod: Schema.optional(Schema.Number),
                    }),
                  ),
                ),
                CAConfig: Schema.optional(
                  Schema.NullOr(
                    Schema.Struct({
                      NodeCertExpiry: Schema.optional(Schema.Number),
                      ExternalCAs: Schema.optional(
                        Schema.Array(
                          Schema.Struct({
                            Protocol: Schema.optional(
                              Schema.Literals(["cfssl"]),
                            ),
                            URL: Schema.optional(Schema.String),
                            Options: Schema.optional(
                              Schema.Record(Schema.String, Schema.String),
                            ),
                            CACert: Schema.optional(Schema.String),
                          }),
                        ),
                      ),
                      SigningCACert: Schema.optional(Schema.String),
                      SigningCAKey: Schema.optional(Schema.String),
                      ForceRotate: Schema.optional(Schema.Number),
                    }),
                  ),
                ),
                EncryptionConfig: Schema.optional(
                  Schema.Struct({
                    AutoLockManagers: Schema.optional(Schema.Boolean),
                  }),
                ),
                TaskDefaults: Schema.optional(
                  Schema.Struct({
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
              }),
            ),
            TLSInfo: Schema.optional(
              Schema.Struct({
                TrustRoot: Schema.optional(Schema.String),
                CertIssuerSubject: Schema.optional(Schema.String),
                CertIssuerPublicKey: Schema.optional(Schema.String),
              }),
            ),
            RootRotationInProgress: Schema.optional(Schema.Boolean),
            DataPathPort: Schema.optional(Schema.Number),
            DefaultAddrPool: Schema.optional(Schema.Array(Schema.String)),
            SubnetSize: Schema.optional(Schema.Number),
          }),
        ),
      ),
    }),
  ),
  LiveRestoreEnabled: Schema.optional(Schema.Boolean),
  Isolation: Schema.optional(Schema.Literals(["default", "hyperv", "process"])),
  InitBinary: Schema.optional(Schema.String),
  ContainerdCommit: Schema.optional(
    Schema.Struct({
      ID: Schema.optional(Schema.String),
      Expected: Schema.optional(Schema.String),
    }),
  ),
  RuncCommit: Schema.optional(
    Schema.Struct({
      ID: Schema.optional(Schema.String),
      Expected: Schema.optional(Schema.String),
    }),
  ),
  InitCommit: Schema.optional(
    Schema.Struct({
      ID: Schema.optional(Schema.String),
      Expected: Schema.optional(Schema.String),
    }),
  ),
  SecurityOptions: Schema.optional(Schema.Array(Schema.String)),
  ProductLicense: Schema.optional(Schema.String),
  DefaultAddressPools: Schema.optional(
    Schema.Array(
      Schema.Struct({
        Base: Schema.optional(Schema.String),
        Size: Schema.optional(Schema.Number),
      }),
    ),
  ),
  Warnings: Schema.optional(Schema.Array(Schema.String)),
  CDISpecDirs: Schema.optional(Schema.Array(Schema.String)),
});
export type SystemInfoOutput = typeof SystemInfoOutput.Type;

// The operation
/**
 * Get system information
 */
export const SystemInfo = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: SystemInfoInput,
  outputSchema: SystemInfoOutput,
}));
