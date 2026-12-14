import { CONFIG } from "./config.js";
import { START_MAP } from "./map.js";

export function createInitialState() {
  return {
    mapId: START_MAP.id,
    x: START_MAP.start.x,
    y: START_MAP.start.y,
    direction: START_MAP.start.direction,
    visited: [`${START_MAP.start.x},${START_MAP.start.y}`]
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(CONFIG.saveKey);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    if (parsed.mapId !== START_MAP.id || !Number.isInteger(parsed.x) || !Number.isInteger(parsed.y)) {
      return createInitialState();
    }
    return parsed;
  } catch {
    return createInitialState();
  }
}

export function saveState(state) {
  try { localStorage.setItem(CONFIG.saveKey, JSON.stringify(state)); }
  catch (error) { console.warn("セーブに失敗しました", error); }
}
