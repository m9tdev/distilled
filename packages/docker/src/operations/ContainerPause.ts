import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { NotFound } from "../errors.ts";

// Input Schema
export const ContainerPauseInput = /*@__PURE__*/ /*#__PURE__*/ Schema.Struct({
  id: Schema.String.pipe(T.PathParam()),
}).pipe(T.Http({ method: "POST", path: "/containers/{id}/pause" }));
export type ContainerPauseInput = typeof ContainerPauseInput.Type;

// Output Schema
export const ContainerPauseOutput = /*@__PURE__*/ /*#__PURE__*/ Schema.Void;
export type ContainerPauseOutput = typeof ContainerPauseOutput.Type;

// The operation
/**
 * Pause a container
 *
 * Use the freezer cgroup to suspend all processes in a container.
 * Traditionally, when suspending a process the `SIGSTOP` signal is used,
 * which is observable by the process being suspended. With the freezer
 * cgroup the process is unaware, and unable to capture, that it is being
 * suspended, and subsequently resumed.
 *
 * @param id - ID or name of the container
 */
export const ContainerPause = /*@__PURE__*/ /*#__PURE__*/ API.make(() => ({
  inputSchema: ContainerPauseInput,
  outputSchema: ContainerPauseOutput,
  errors: [NotFound] as const,
}));
