"use client";

import { AgentActivity } from "../../primitives/agent-activity/agent-activity";
import { Button } from "../../primitives/button/button";

export type SessionControlsProps =
  | { state: "running"; onPause: () => void; onStop: () => void; busy?: boolean }
  | { state: "paused"; onResume: () => void; onStop: () => void; busy?: boolean }
  | { state: "stopped" };

/**
 * Session status and the controls a person can use on an agent run.
 *
 * Use when:
 * - surfacing an agent's current run state and pause, resume, or stop actions in the chat
 * - the application dispatches each action and returns the authoritative run state
 *
 * @kind layout
 */
export function SessionControls(props: SessionControlsProps) {
  const status = props.state === "running" ? "working" : props.state;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <AgentActivity state={status} statusLabel={props.state === "running" ? "Running" : undefined} live />
      {props.state !== "stopped" && (
        <>
          <Button type="button" size="sm" disabled={props.busy} onClick={props.state === "running" ? props.onPause : props.onResume}>
            {props.state === "running" ? "Pause" : "Resume"}
          </Button>
          <Button type="button" size="sm" disabled={props.busy} onClick={props.onStop}>Stop</Button>
        </>
      )}
    </div>
  );
}
