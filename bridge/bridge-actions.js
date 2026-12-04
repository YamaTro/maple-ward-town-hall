import { callers } from "../agency.js";
import { publicActions } from "../site-actions.js";

export function registerActions(actions) {
  for (const action of publicActions) {
    actions.register({ ...action, effect: "read", availability: "bridge", callerOrigins: callers });
  }
}
