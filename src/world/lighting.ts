import * as THREE from "three"

export function createLighting(scene: THREE.Scene) {
  const ambient = new THREE.AmbientLight(0xffffff, 0.4)
  scene.add(ambient)

  const sun = new THREE.DirectionalLight(0xffffff, 1.5)
  sun.position.set(20, 30, 10)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.camera.near = 0.5
  sun.shadow.camera.far = 60
  sun.shadow.camera.left = -20
  sun.shadow.camera.right = 20
  sun.shadow.camera.top = 20
  sun.shadow.camera.bottom = -20
  scene.add(sun)

  const fill = new THREE.DirectionalLight(0x8888ff, 0.3)
  fill.position.set(-10, 5, -10)
  scene.add(fill)
}
