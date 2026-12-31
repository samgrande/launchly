import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "fs";
import { join } from "path";

// Launchly persistence, ported from the overlay's server-wrapper.js.
// State lives next to the rest of the config (HOMEPAGE_CONFIG_DIR or ./config).
const CONF_DIR = process.env.HOMEPAGE_CONFIG_DIR || join(process.cwd(), "config");
export const LAYOUT_FILE = join(CONF_DIR, "dashboard-layout.json");
export const NOTES_FILE = join(CONF_DIR, "notes.json");

const PALETTE = new Set(["slate", "red", "amber", "green", "teal", "blue", "violet", "pink"]);
export const MAX_NOTES_LENGTH = 20000;

const clampInt = (value, min, max, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? Math.max(min, Math.min(max, parsed)) : fallback;
};

export function readJsonFile(file) {
  return JSON.parse(readFileSync(file, "utf8"));
}

export function writeJsonFileAtomic(file, payload) {
  if (!existsSync(CONF_DIR)) mkdirSync(CONF_DIR, { recursive: true });
  const temp = `${file}.tmp-${process.pid}-${Date.now()}`;
  writeFileSync(temp, `${JSON.stringify(payload, null, 2)}\n`, { mode: 0o644 });
  renameSync(temp, file);
}

export function validateLayout(input) {
  if (!input || typeof input !== "object" || input.version !== 1) throw new Error("unsupported schema version");
  const source = input.settings && typeof input.settings === "object" ? input.settings : {};
  const glass = source.glass && typeof source.glass === "object" ? source.glass : {};
  const cleanStrings = (value) =>
    Array.isArray(value)
      ? [
          ...new Set(
            value.filter((item) => typeof item === "string" && item.length <= 120).map((item) => item.slice(0, 120)),
          ),
        ].slice(0, 200)
      : [];

  const legacyOpacity = Number(glass.opacity);
  let savedTransparency =
    glass.transparency != null ? Number(glass.transparency) : Number.isFinite(legacyOpacity) ? 100 - legacyOpacity : 15;
  let savedBlur = glass.blur != null ? Number(glass.blur) : 0;
  // Migrate old defaults to new denser defaults.
  if (savedTransparency === 70 && (savedBlur === 8 || !Number.isFinite(savedBlur))) {
    savedTransparency = 15;
    savedBlur = 0;
  }

  const settings = {
    theme: PALETTE.has(source.theme) ? source.theme : "slate",
    glass: {
      transparency: clampInt(Number.isFinite(savedTransparency) ? savedTransparency : 15, 0, 95, 15),
      blur: clampInt(Number.isFinite(savedBlur) ? savedBlur : 0, 0, 24, 0),
    },
    availableOnly: source.availableOnly === true,
    hidden: cleanStrings(source.hidden),
    mobileOrder: cleanStrings(source.mobileOrder),
  };

  const seen = new Set();
  const items = [];
  for (const raw of Array.isArray(input.items) ? input.items.slice(0, 200) : []) {
    if (!raw || typeof raw.id !== "string" || !raw.id || seen.has(raw.id)) continue;
    seen.add(raw.id);
    items.push({
      id: raw.id.slice(0, 120),
      x: clampInt(raw.x, 0, 11, 0),
      y: clampInt(raw.y, 0, 96, 0),
      w: clampInt(raw.w, 3, 12, 4),
      h: clampInt(raw.h, 2, 12, 2),
      hidden: raw.hidden === true,
    });
  }

  return { version: 1, savedAt: new Date().toISOString(), settings, items };
}

export function validateNotes(input) {
  if (!input || typeof input !== "object") throw new Error("invalid payload");
  if (typeof input.notes !== "string") throw new Error("notes must be a string");
  if (input.notes.length > MAX_NOTES_LENGTH) throw new Error("notes too long");
  return { version: 1, notes: input.notes, updatedAt: new Date().toISOString() };
}
