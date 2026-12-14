export class GameUI {
  constructor() {
    this.messageEl = document.querySelector("#message");
    this.positionEl = document.querySelector("#position-label");
    this.floorEl = document.querySelector("#floor-label");
    this.mapCanvas = document.querySelector("#minimap");
    this.mapCtx = this.mapCanvas.getContext("2d");
  }
  message(text) { this.messageEl.textContent = text; }
  updatePosition(state, map) {
    this.positionEl.textContent = `位置: ${state.x + 1}, ${state.y + 1}`;
    this.floorEl.textContent = map.name;
  }
  drawMap(map, state) {
    const c = this.mapCtx, size = this.mapCanvas.width, cell = size / Math.max(map.width, map.height);
    c.clearRect(0, 0, size, size);
    c.fillStyle = "#111820"; c.fillRect(0, 0, size, size);
    const ox = (size - map.width * cell) / 2, oy = (size - map.height * cell) / 2;
    const seen = new Set(state.visited);
    for (let y = 0; y < map.height; y++) for (let x = 0; x < map.width; x++) {
      if (!seen.has(`${x},${y}`)) continue;
      c.fillStyle = map.tiles[y][x] === 1 ? "#777d80" : "#d8d0b8";
      c.fillRect(ox + x * cell + 1, oy + y * cell + 1, cell - 2, cell - 2);
    }
    c.fillStyle = "#e7a84b";
    c.fillRect(ox + state.x * cell + cell * .2, oy + state.y * cell + cell * .2, cell * .6, cell * .6);
    const dirs = [[0,-1],[1,0],[0,1],[-1,0]], [dx,dy] = dirs[state.direction];
    c.strokeStyle = "#e7a84b"; c.lineWidth = 2; c.beginPath();
    c.moveTo(ox + (state.x + .5) * cell, oy + (state.y + .5) * cell);
    c.lineTo(ox + (state.x + .5 + dx * .7) * cell, oy + (state.y + .5 + dy * .7) * cell); c.stroke();
  }
}
