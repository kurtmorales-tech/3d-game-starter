import type { PlayerStats } from "../player/controller"

interface HUD {
  update: (stats: PlayerStats) => void
}

export function createHUD(): HUD {
  const container = document.createElement("div")
  container.id = "hud"
  container.style.cssText = `
    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
    pointer-events: none; font-family: 'Courier New', monospace;
    color: #fff; user-select: none;
  `
  document.body.appendChild(container)

  const crosshair = document.createElement("div")
  crosshair.style.cssText = `
    position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
    width: 20px; height: 20px;
  `
  crosshair.innerHTML = `
    <svg viewBox="0 0 20 20" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="2">
      <line x1="10" y1="0" x2="10" y2="8"/>
      <line x1="10" y1="12" x2="10" y2="20"/>
      <line x1="0" y1="10" x2="8" y2="10"/>
      <line x1="12" y1="10" x2="20" y2="10"/>
      <circle cx="10" cy="10" r="2"/>
    </svg>
  `
  container.appendChild(crosshair)

  const info = document.createElement("div")
  info.style.cssText = `
    position: absolute; bottom: 16px; left: 50%; transform: translateX(-50%);
    font-size: 13px; color: rgba(255,255,255,0.5);
    text-align: center; line-height: 1.6;
  `
  info.textContent = "Click to play  |  WASD to move  |  Mouse to look"
  container.appendChild(info)

  const stats = document.createElement("div")
  stats.style.cssText = `
    position: absolute; top: 8px; left: 8px;
    font-size: 12px; color: rgba(255,255,255,0.5);
    line-height: 1.5;
  `
  container.appendChild(stats)

  return {
    update(s: PlayerStats) {
      stats.textContent = `FPS: ${s.fps}  |  Pos: ${s.pos}`
    },
  }
}
