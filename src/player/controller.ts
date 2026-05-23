import * as THREE from "three"
import { FirstPersonCamera } from "./camera"

export interface PlayerStats {
  pos: string
  fps: number
}

export function createPlayerController(
  camera: THREE.PerspectiveCamera,
  domElement: HTMLElement,
) {
  const fpCam = new FirstPersonCamera(camera, domElement)
  const velocity = new THREE.Vector3()
  const direction = new THREE.Vector3()
  let isLocked = false
  let fps = 0
  let frameCount = 0
  let fpsTime = 0

  const keys = new Set<string>()

  domElement.addEventListener("click", () => domElement.requestPointerLock())
  document.addEventListener("pointerlockchange", () => {
    isLocked = document.pointerLockElement === domElement
  })
  document.addEventListener("keydown", (e) => keys.add(e.code))
  document.addEventListener("keyup", (e) => keys.delete(e.code))
  document.addEventListener("mousemove", (e) => {
    if (isLocked) fpCam.onMouseMove(e)
  })

  function update(dt: number) {
    if (!isLocked) return

    const speed = 5
    velocity.x -= velocity.x * 10 * dt
    velocity.z -= velocity.z * 10 * dt

    direction.set(0, 0, 0)
    if (keys.has("KeyW")) direction.z -= 1
    if (keys.has("KeyS")) direction.z += 1
    if (keys.has("KeyA")) direction.x -= 1
    if (keys.has("KeyD")) direction.x += 1

    if (direction.length() > 0) {
      direction.normalize()
      const yaw = fpCam.yaw
      const forward = new THREE.Vector3(
        -Math.sin(yaw),
        0,
        -Math.cos(yaw),
      )
      const right = new THREE.Vector3().crossVectors(
        forward,
        new THREE.Vector3(0, 1, 0),
      )
      const move = new THREE.Vector3()
        .addScaledVector(forward, -direction.z)
        .addScaledVector(right, direction.x)
      velocity.x += move.x * speed * dt
      velocity.z += move.z * speed * dt
    }

    camera.position.x += velocity.x * dt
    camera.position.z += velocity.z * dt

    frameCount++
    fpsTime += dt
    if (fpsTime >= 0.5) {
      fps = Math.round(frameCount / fpsTime)
      frameCount = 0
      fpsTime = 0
    }
  }

  function getStats(): PlayerStats {
    const p = camera.position
    return {
      pos: `${p.x.toFixed(1)}, ${p.z.toFixed(1)}`,
      fps,
    }
  }

  return { update, getStats }
}
