/**
 * Docker API Client.
 *
 * Wraps the shared REST client from sdk-core with Docker-specific
 * error matching and credential handling.
 */
import * as Effect from "effect/Effect";
import * as Schema from "effect/Schema";
import { makeAPI } from "@distilled.cloud/core/client";
import { parseRetryAfterForStatus } from "@distilled.cloud/core/retry-after";
import { Retry } from "./retry.ts";
import {
  HTTP_STATUS_MAP,
  UnknownDockerError,
  DockerParseError,
} from "./errors.ts";

// Re-export for backwards compatibility
export { UnknownDockerError } from "./errors.ts";
import { Credentials } from "./credentials.ts";

// API Error Response Schema
const ApiErrorResponse = Schema.Struct({
  code: Schema.optional(Schema.String),
  message: Schema.String,
});

/**
 * Match a Docker API error response to the appropriate error class based on HTTP status.
 *
 * Docker's Engine API uses a simple `{ "message": "..." }` shape for errors;
 * follow-up migration phases will tighten this once we've cataloged the
 * vendor's actual error shapes via integration tests.
 */
const matchError = (
  status: number,
  errorBody: unknown,
  _errors?: readonly unknown[],
  headers?: Record<string, string | undefined>,
): Effect.Effect<never, unknown> => {
  try {
    const parsed = Schema.decodeUnknownSync(ApiErrorResponse)(errorBody);
    const ErrorClass = (HTTP_STATUS_MAP as any)[status];
    if (ErrorClass) {
      return Effect.fail(
        new ErrorClass({
          message: parsed.message ?? "",
          retryAfter: parseRetryAfterForStatus(status, headers),
        }),
      );
    }
    return Effect.fail(
      new UnknownDockerError({
        code: parsed.code,
        message: parsed.message,
        body: errorBody,
      }),
    );
  } catch {
    return Effect.fail(new UnknownDockerError({ body: errorBody }));
  }
};

/**
 * Docker API client.
 */
export const API = makeAPI<Credentials>({
  credentials: Credentials as any,
  getBaseUrl: (creds: any) => creds.apiBaseUrl,
  // TODO: implement auth headers for the real API. Docker's Engine API
  // does not use a single static auth scheme — it relies on transport-level
  // trust (UNIX socket, mTLS for tcp://) and per-call X-Registry-Auth headers
  // for registry operations. Wire those up in a later phase.
  getAuthHeaders: (_creds: any): Record<string, string> => ({}),
  matchError,
  ParseError: DockerParseError as any,
  retry: Retry as any,
});
