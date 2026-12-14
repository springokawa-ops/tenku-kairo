// 0 = 通路, 1 = 壁, 2 = 扉（現在は壁として扱う）
export const START_MAP = {
  id: "floor01",
  name: "天空廻廊 1F",
  width: 9,
  height: 9,
  start: { x: 1, y: 1, direction: 1 },
  // direction: 0=北, 1=東, 2=南, 3=西
  tiles: [
    [1,1,1,1,1,1,1,1,1],
    [1,0,0,0,1,0,0,0,1],
    [1,0,1,0,1,0,1,0,1],
    [1,0,1,0,0,0,1,0,1],
    [1,0,1,1,1,0,1,0,1],
    [1,0,0,0,1,0,0,0,1],
    [1,1,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1]
  ]
};

export function isWalkable(map, x, y) {
  return y >= 0 && y < map.height && x >= 0 && x < map.width && map.tiles[y][x] === 0;
}
