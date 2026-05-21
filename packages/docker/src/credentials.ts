import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Context from "effect/Context";
import { ConfigError } from "@distilled.cloud/core/errors";

// TODO: set this to the real base URL after reading the vendor spec/docs.
// Docker's Engine API is typically served over a local UNIX socket
// (/var/run/docker.sock) or HTTP at http://localhost:2375 / https://host:2376.
// Subsequent migration phases will introduce a proper UDS-aware transport
// and version negotiation; this scaffold defaults to an empty string so
// that no real network calls succeed until the client is wired up.
export const DEFAULT_API_BASE_URL = "";

export interface Config {
  readonly apiKey: string;
  readonly apiBaseUrl: string;
}

export class Credentials extends Context.Service<Credentials, Config>()(
  "DockerCredentials",
) {}

export const CredentialsFromEnv = Layer.effect(
  Credentials,
  Effect.gen(function* () {
    const apiKey = process.env.DOCKER_API_KEY;

    if (!apiKey) {
      return yield* new ConfigError({
        message: "DOCKER_API_KEY environment variable is required",
      });
    }

    return { apiKey, apiBaseUrl: DEFAULT_API_BASE_URL };
  }),
);
