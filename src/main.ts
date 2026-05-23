import * as THREE from "three"
import { createScene } from "./world/scene"
import { createLighting } from "./world/lighting"
import { createGround } from "./world/ground"
import { createPlayerController } from "./player/controller"
import { createHUD } from "./ui/hud"

const { scene, camera, renderer } = createScene()
createLighting(scene)
createGround(scene)

const clock = new THREE.Clock()
const controller = createPlayerController(camera, renderer.domElement)
const hud = createHUD()

const cubes: THREE.Mesh[] = []
for (let i = 0; i < 10; i++) {
  const geo = new THREE.BoxGeometry(1, 1, 1)
  const mat = new THREE.MeshStandardMaterial({
    color: new THREE.Color().setHSL(i / 10, 0.8, 0.5),
    metalness: 0.3,
    roughness: 0.4,
  })
  const mesh = new THREE.Mesh(geo, mat)
  const angle = (i / 10) * Math.PI * 2
  mesh.position.set(Math.cos(angle) * 4, 0.5, Math.sin(angle) * 4)
  scene.add(mesh)
  cubes.push(mesh)
}

function animate() {
  requestAnimationFrame(animate)
  const dt = clock.getDelta()
  controller.update(dt)

  cubes.forEach((c, i) => {
    c.rotation.x += dt * 0.5
    c.rotation.y += dt * 0.8
  })

  hud.update(controller.getStats())
  renderer.render(scene, camera)
}

animate()
