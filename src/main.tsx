import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { startBackgroundImageCaching } from './engine/imagePrefetcher'

startBackgroundImageCaching()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Keep the landing loader looping until the visitor clicks/taps anywhere (or presses a key)
const armGlobalLoader = () => {
  const el = document.getElementById('sg-global-loader')
  if (!el) return
  const prompt = document.getElementById('sg-loader-prompt')
  if (prompt) {
    prompt.textContent = 'Tap anywhere to begin  ·  点击任意处开始'
  }
  let dismissed = false
  const dismiss = () => {
    if (dismissed) return
    dismissed = true
    window.removeEventListener('pointerdown', dismiss, true)
    window.removeEventListener('keydown', dismiss, true)
    window.dispatchEvent(new CustomEvent('sg-loader-dismissed'))
    el.classList.add('sg-loader-exit')
    window.setTimeout(() => el.remove(), 440)
  }
  window.addEventListener('pointerdown', dismiss, true)
  window.addEventListener('keydown', dismiss, true)
}
requestAnimationFrame(armGlobalLoader)
