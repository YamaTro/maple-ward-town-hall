import { residencyOffice, wasteSticker } from "./services.js";

const text = { type: "string" };
export const publicActions = [{
  name: "residency_office",
  description: "Read opening times, visit duration, documents, certificate fee and official partner-page links for an ISO service date.",
  inputSchema: { type: "object", properties: { date: text }, required: ["date"], additionalProperties: false },
  execute: residencyOffice,
}, {
  name: "waste_sticker",
  description: "Read the sticker fee and next collection day from a date for a desk, chair or mattress in a Maple Ward district.",
  inputSchema: {
    type: "object",
    properties: { date: text, ward: { type: "string", enum: ["central", "north", "south"] }, item: { type: "string", enum: ["desk", "chair", "mattress"] } },
    required: ["date", "ward", "item"], additionalProperties: false,
  },
  execute: wasteSticker,
}];

export function registerActions(actions) {
  for (const action of publicActions) actions.register({ ...action, effect: "read" });
}
