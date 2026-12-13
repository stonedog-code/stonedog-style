import React from "react";
import StyledAlert, { type AlertStatus } from "./StyledAlert";

/**
 * Mount target for `StyledAlert.ct.tsx`.
 *
 * `surface` sets the background the alert is placed ON, and it is the point of
 * the harness: the status chips default to a translucent tint, so their
 * rendered colour depends on what is behind them. A test that only ever placed
 * them on one surface would prove nothing about the claim that one default
 * works on both a light theme and a dark one.
 */
export function AlertHarness({
  status = "info",
  surface = "#0f172a",
  text = "#f8fafc",
  title = "Heads up",
  message = "Something happened that you should know about.",
}: {
  status?: AlertStatus;
  surface?: string;
  text?: string;
  title?: string;
  message?: string;
}) {
  return (
    <div
      data-testid="surface"
      style={{ background: surface, color: text, padding: "16px", width: "100%" }}
    >
      <StyledAlert status={status} title={title}>
        {message}
      </StyledAlert>
    </div>
  );
}

/**
 * A dismissible alert whose host does what a real one does: stops rendering it
 * (NEH-2395). The state lives here because `StyledAlert` deliberately holds
 * none, and `data-dismissed` lets a test read the outcome without guessing at
 * what "gone" looks like.
 */
export function DismissibleAlertHarness({
  status = "error",
  surface = "#0f172a",
  text = "#f8fafc",
  message = "Something happened that you should know about.",
}: {
  status?: AlertStatus;
  surface?: string;
  text?: string;
  message?: string;
}) {
  const [dismissed, setDismissed] = React.useState(false);
  return (
    <div
      data-testid="surface"
      data-dismissed={dismissed ? "yes" : "no"}
      style={{ background: surface, color: text, padding: "16px", width: "100%" }}
    >
      {!dismissed && (
        <StyledAlert status={status} title="Please fix the following:" onDismiss={() => setDismissed(true)}>
          {message}
        </StyledAlert>
      )}
    </div>
  );
}

export default AlertHarness;
