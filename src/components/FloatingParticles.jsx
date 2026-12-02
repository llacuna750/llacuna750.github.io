import { useEffect, useRef } from 'react'

export const PARTICLE_CONFIG = Object.freeze({
  count: 56,
  minSize: 0.45,
  maxSize: 1.45,
  minOpacity: 0.045,
  maxOpacity: 0.16,
  minSpeed: 0.7,
  maxSpeed: 3.6,
  maxBlur: 0.8,
})

const randomBetween = (min, max) => min + Math.random() * (max - min)

function FloatingParticles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')

    if (!canvas || !context) return undefined

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reducedMotion = motionPreference.matches
    let width = 0
    let height = 0
    let particles = []
    let frameId = 0
    let lastTime = 0
    let elapsed = 0
    let particleColor = getComputedStyle(canvas).color

    const createParticle = () => {
      const direction = randomBetween(0, Math.PI * 2)
      const speed = randomBetween(PARTICLE_CONFIG.minSpeed, PARTICLE_CONFIG.maxSpeed)

      return {
        x: randomBetween(0, width),
        y: randomBetween(0, height),
        vx: Math.cos(direction) * speed,
        vy: Math.sin(direction) * speed,
        size: randomBetween(PARTICLE_CONFIG.minSize, PARTICLE_CONFIG.maxSize),
        opacity: randomBetween(PARTICLE_CONFIG.minOpacity, PARTICLE_CONFIG.maxOpacity),
        blur: randomBetween(0, PARTICLE_CONFIG.maxBlur),
        phase: randomBetween(0, Math.PI * 2),
        driftRate: randomBetween(0.12, 0.42),
        wander: randomBetween(0.08, 0.32),
      }
    }

    const draw = () => {
      context.clearRect(0, 0, width, height)
      context.fillStyle = particleColor

      for (const particle of particles) {
        context.globalAlpha = particle.opacity
        if ('filter' in context) context.filter = `blur(${particle.blur}px)`
        context.beginPath()
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        context.fill()
      }

      context.globalAlpha = 1
      if ('filter' in context) context.filter = 'none'
    }

    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect()
      const nextWidth = Math.max(1, bounds.width)
      const nextHeight = Math.max(1, bounds.height)
      const previousWidth = width
      const previousHeight = height
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.round(nextWidth * pixelRatio)
      canvas.height = Math.round(nextHeight * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

      if (particles.length && previousWidth && previousHeight) {
        for (const particle of particles) {
          particle.x = (particle.x / previousWidth) * nextWidth
          particle.y = (particle.y / previousHeight) * nextHeight
        }
      }

      width = nextWidth
      height = nextHeight
      if (!particles.length) {
        particles = Array.from({ length: PARTICLE_CONFIG.count }, createParticle)
      }

      if (reducedMotion) draw()
    }

    const animate = (time) => {
      if (!lastTime) lastTime = time
      const delta = Math.min((time - lastTime) / 1000, 0.05)
      lastTime = time
      elapsed += delta

      for (const particle of particles) {
        particle.x += (
          particle.vx + Math.sin(elapsed * particle.driftRate + particle.phase) * particle.wander
        ) * delta
        particle.y += (
          particle.vy + Math.cos(elapsed * particle.driftRate + particle.phase) * particle.wander
        ) * delta

        const margin = particle.size * 3
        if (particle.x < -margin) particle.x = width + margin
        else if (particle.x > width + margin) particle.x = -margin
        if (particle.y < -margin) particle.y = height + margin
        else if (particle.y > height + margin) particle.y = -margin
      }

      draw()
      frameId = window.requestAnimationFrame(animate)
    }

    const updateParticleColor = () => {
      particleColor = getComputedStyle(canvas).color
      if (reducedMotion) draw()
    }

    const handleMotionPreferenceChange = (event) => {
      reducedMotion = event.matches

      if (reducedMotion) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
        lastTime = 0
        draw()
      } else if (!document.hidden && !frameId) {
        lastTime = 0
        frameId = window.requestAnimationFrame(animate)
      }
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
      } else if (!reducedMotion && !frameId) {
        lastTime = 0
        frameId = window.requestAnimationFrame(animate)
      }
    }

    const themeObserver = new MutationObserver(updateParticleColor)
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas, { passive: true })
    document.addEventListener('visibilitychange', handleVisibilityChange)
    motionPreference.addEventListener('change', handleMotionPreferenceChange)

    if (!reducedMotion && !document.hidden) {
      frameId = window.requestAnimationFrame(animate)
    }

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resizeCanvas)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      motionPreference.removeEventListener('change', handleMotionPreferenceChange)
      themeObserver.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} className="floating-particles" aria-hidden="true" />
}

export default FloatingParticles
