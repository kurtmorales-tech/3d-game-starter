import * as THREE from "three"

export class FirstPersonCamera {
  private euler = new THREE.Euler(0, 0, 0, "YXZ")
  private sensitivity = 0.002

  constructor(
    private camera: THREE.PerspectiveCamera,
    private domElement: HTMLElement,
  ) {
    this.camera.rotation.order = "YXZ"
  }

  get yaw() {
    return this.euler.y
  }

  get pitch() {
    return this.euler.x
  }

  onMouseMove(event: MouseEvent) {
    this.euler.y -= event.movementX * this.sensitivity
    this.euler.x -= event.movementY * this.sensitivity
    this.euler.x = Math.max(
      -Math.PI / 2 + 0.01,
      Math.min(Math.PI / 2 - 0.01, this.euler.x),
    )
    this.camera.quaternion.setFromEuler(this.euler)
  }
}
