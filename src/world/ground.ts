import * as THREE from "three"

export function createGround(scene: THREE.Scene) {
  const geo = new THREE.PlaneGeometry(40, 40)
  const mat = new THREE.MeshStandardMaterial({
    color: 0x3a7d44,
    roughness: 0.8,
    metalness: 0.0,
  })
  const ground = new THREE.Mesh(geo, mat)
  ground.rotation.x = -Math.PI / 2
  ground.receiveShadow = true
  scene.add(ground)

  const grid = new THREE.GridHelper(40, 40, 0x000000, 0x444444)
  grid.position.y = 0.01
  scene.add(grid)
}
