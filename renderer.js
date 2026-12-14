import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { CONFIG } from "./config.js";
import { isWalkable } from "./map.js";

export class DungeonRenderer {
  constructor(container, map) {
    this.container = container;
    this.map = map;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x17232c);
    this.scene.fog = new THREE.Fog(0x17232c, 5, 19);
    this.camera = new THREE.PerspectiveCamera(CONFIG.fov, 1, 0.1, 60);
    this.camera.position.y = CONFIG.cameraHeight;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "low-power" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    this.renderer.shadowMap.enabled = false;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);

    this.scene.add(new THREE.HemisphereLight(0xb9d8ed, 0x45392e, 2.0));
    const light = new THREE.DirectionalLight(0xffdfb0, 1.4);
    light.position.set(3, 7, 4);
    this.scene.add(light);

    const floorMat = new THREE.MeshStandardMaterial({ color: 0x625b50, roughness: 1 });
    const ceilMat = new THREE.MeshStandardMaterial({ color: 0x333b40, roughness: 1 });
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x77766e, roughness: 1 });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(map.width * CONFIG.cellSize, map.height * CONFIG.cellSize), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set((map.width - 1) * CONFIG.cellSize / 2, 0, (map.height - 1) * CONFIG.cellSize / 2);
    this.scene.add(floor);
    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(map.width * CONFIG.cellSize, map.height * CONFIG.cellSize), ceilMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set((map.width - 1) * CONFIG.cellSize / 2, CONFIG.wallHeight, (map.height - 1) * CONFIG.cellSize / 2);
    this.scene.add(ceiling);

    const geometry = new THREE.BoxGeometry(CONFIG.cellSize, CONFIG.wallHeight, CONFIG.cellSize);
    for (let y = 0; y < map.height; y++) {
      for (let x = 0; x < map.width; x++) {
        if (map.tiles[y][x] !== 1) continue;
        const wall = new THREE.Mesh(geometry, wallMat);
        wall.position.set(x * CONFIG.cellSize, CONFIG.wallHeight / 2, y * CONFIG.cellSize);
        this.scene.add(wall);
      }
    }
    this.resize();
    window.addEventListener("resize", () => this.resize());
    this.render();
  }

  resize() {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.render();
  }

  setPosition(x, y, direction) {
    const s = CONFIG.cellSize;
    this.camera.position.set(x * s, CONFIG.cameraHeight, y * s);
    // 北は-Z方向
    this.camera.rotation.order = "YXZ";
    this.camera.rotation.y = -direction * Math.PI / 2;
    this.render();
  }

  render() { this.renderer.render(this.scene, this.camera); }
  dispose() { this.renderer.dispose(); }
}
