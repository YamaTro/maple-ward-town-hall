import { dayLabel, validDate } from "./dates.js";
import { partners } from "./agency.js";

export const hours = { opens: "09:00", closes: "12:00", days: "Daily" };
export const residency = {
  certificate: "Resident Certificate",
  minutes: 20,
  documents: ["Photo ID", "Proof of your new Maple Ward address"],
  fee: 0,
};
export const wards = {
  central: { name: "Central Maple Ward", day: "Tuesday", desk: 500, chair: 300, mattress: 800 },
  north: { name: "North Maple Ward", day: "Thursday", desk: 600, chair: 400, mattress: 900 },
  south: { name: "South Maple Ward", day: "Saturday", desk: 500, chair: 300, mattress: 800 },
};

export function residencyOffice({ date }) {
  if (!validDate(date)) return { ok: false, reason: "Choose a valid service date." };
  return {
    ok: true, date, ...hours, ...residency,
    agencies: Object.fromEntries(Object.entries(partners).map(([id, peer]) => [id, peer.base])),
  };
}

export function wasteSticker({ ward, item, date }) {
  if (!Object.hasOwn(wards, ward) || !["desk", "chair", "mattress"].includes(item) || !validDate(date)) {
    return { ok: false, reason: "Choose a listed district, item and valid date." };
  }
  const district = wards[ward];
  // By the time the sticker counter opens, that day’s set-out deadline has passed.
  const pickup = new Date(date + "T12:00:00Z");
  pickup.setUTCDate(pickup.getUTCDate() + 1);
  while (dayLabel(pickup.toISOString().slice(0, 10)) !== district.day) {
    pickup.setUTCDate(pickup.getUTCDate() + 1);
  }
  return {
    ok: true, date, ward: district.name, item, fee: district[item], currency: "JPY",
    pickup: pickup.toISOString().slice(0, 10), day: district.day, curbBy: "08:00",
  };
}
