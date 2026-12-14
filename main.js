import { CONFIG } from "./config.js";
import { START_MAP, isWalkable } from "./map.js";
import { loadState, saveState, createInitialState } from "./state.js";
import { DungeonRenderer } from "./renderer.js";
import { GameUI } from "./ui.js";

const map = START_MAP;
let state = loadState();
const renderer = new DungeonRenderer(document.querySelector("#viewport"), map);
const ui = new GameUI();
let busy = false;

function refresh() {
  renderer.setPosition(state.x, state.y, state.direction);
  ui.updatePosition(state, map);
  ui.drawMap(map, state);
  saveState(state);
}
function visited() {
  const key = `${state.x},${state.y}`;
  if (!state.visited.includes(key)) state.visited.push(key);
}
function moveForward(back = false) {
  if (busy) return;
  const dirs = [[0,-1],[1,0],[0,1],[-1,0]];
  const [dx,dy] = dirs[state.direction];
  const sign = back ? -1 : 1;
  const nx = state.x + dx * sign, ny = state.y + dy * sign;
  if (!isWalkable(map, nx, ny)) {
    ui.message("壁が行く手を阻んでいる。");
    return;
  }
  busy = true;
  state.x = nx; state.y = ny; visited(); refresh();
  ui.message("静かな回廊が続いている……");
  setTimeout(() => { busy = false; }, CONFIG.moveDurationMs);
}
function turn(amount) {
  if (busy) return;
  state.direction = (state.direction + amount + 4) % 4;
  refresh();
}
function act(action) {
  switch (action) {
    case "forward": moveForward(false); break;
    case "back": moveForward(true); break;
    case "left": turn(3); break;
    case "right": turn(1); break;
    case "turn-left": turn(3); break;
    case "turn-right": turn(1); break;
  }
}
document.querySelectorAll("[data-action]").forEach(button => {
  const action = button.dataset.action;
  button.addEventListener("pointerdown", e => { e.preventDefault(); act(action); });
});
document.querySelector("#reset-button").addEventListener("click", () => {
  state = createInitialState(); refresh(); ui.message("探索を最初から開始した。");
});
document.querySelector("#map-toggle").addEventListener("click", () => {
  const el = document.querySelector("#minimap-wrap");
  el.style.display = el.style.display === "none" ? "block" : "none";
});
window.addEventListener("keydown", e => {
  const keys = { ArrowUp:"forward", ArrowDown:"back", ArrowLeft:"left", ArrowRight:"right" };
  if (keys[e.key]) { e.preventDefault(); act(keys[e.key]); }
});
refresh();
document.querySelector("#loading").classList.add("hidden");
