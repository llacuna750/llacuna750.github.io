import { useEffect, useRef } from 'react'
import { CONSTELLATION_CONFIG } from './constellationConfig.js'

const randomBetween = (min, max) => min + Math.random() * (max - min)

function ConstellationNetwork() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')

    if (!canvas || !context) return undefined

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointer = { x: 0, y: 0, active: false }
    let reducedMotion = motionPreference.matches
    let width = 0
    let height = 0
    let particles = []
    let frameId = 0
    let lastTime = 0
    let elapsed = 0
    let particleColor = CONSTELLATION_CONFIG.color || window.getComputedStyle(canvas).color

    const createParticle = () => {
      const direction = randomBetween(0, Math.PI * 2)
      const speed = randomBetween(CONSTELLATION_CONFIG.minSpeed, CONSTELLATION_CONFIG.maxSpeed)
      const velocityX = Math.cos(direction) * speed
      const velocityY = Math.sin(direction) * speed

      return {
        x: randomBetween(0, width),
        y: randomBetween(0, height),
        baseVelocityX: velocityX,
        baseVelocityY: velocityY,
        velocityX,
        velocityY,
        size: randomBetween(CONSTELLATION_CONFIG.minSize, CONSTELLATION_CONFIG.maxSize),
        opacity: randomBetween(CONSTELLATION_CONFIG.minOpacity, CONSTELLATION_CONFIG.maxOpacity),
        glow: Math.random() < CONSTELLATION_CONFIG.glowChance
          ? randomBetween(0.2, 0.65)
          : 0,
        phase: randomBetween(0, Math.PI * 2),
        driftRate: randomBetween(0.3, 0.85),
        wander: randomBetween(0.12, 0.5),
      }
    }

    const drawConnections = (distanceLimit) => {
      const distanceLimitSquared = distanceLimit * distanceLimit
      context.lineWidth = CONSTELLATION_CONFIG.connectionWidth
      context.strokeStyle = particleColor
      context.shadowBlur = 0

      for (let firstIndex = 0; firstIndex < particles.length; firstIndex += 1) {
        const first = particles[firstIndex]

        for (let secondIndex = firstIndex + 1; secondIndex < particles.length; secondIndex += 1) {
          const second = particles[secondIndex]
          const deltaX = second.x - first.x
          const deltaY = second.y - first.y
          const distanceSquared = deltaX * deltaX + deltaY * deltaY

          if (distanceSquared >= distanceLimitSquared) continue

          const distance = Math.sqrt(distanceSquared)
          const proximity = 1 - distance / distanceLimit
          const depth = (first.opacity + second.opacity) / (2 * CONSTELLATION_CONFIG.maxOpacity)
          context.globalAlpha = CONSTELLATION_CONFIG.connectionOpacity * proximity * depth
          context.beginPath()
          context.moveTo(first.x, first.y)
          context.lineTo(second.x, second.y)
          context.stroke()
        }
      }
    }

    const drawPointerConnections = (mouseRadius) => {
      if (!pointer.active) return

      const mouseRadiusSquared = mouseRadius * mouseRadius
      context.lineWidth = CONSTELLATION_CONFIG.connectionWidth
      context.strokeStyle = particleColor
      context.shadowBlur = 0

      for (const particle of particles) {
        const deltaX = particle.x - pointer.x
        const deltaY = particle.y - pointer.y
        const distanceSquared = deltaX * deltaX + deltaY * deltaY

        if (distanceSquared >= mouseRadiusSquared) continue

        const proximity = 1 - Math.sqrt(distanceSquared) / mouseRadius
        context.globalAlpha = CONSTELLATION_CONFIG.connectionOpacity * proximity * 0.7
        context.beginPath()
        context.moveTo(pointer.x, pointer.y)
        context.lineTo(particle.x, particle.y)
        context.stroke()
      }
    }

    const draw = () => {
      const isMobile = width <= CONSTELLATION_CONFIG.mobileBreakpoint
      const connectionDistance = isMobile
        ? CONSTELLATION_CONFIG.mobileConnectionDistance
        : CONSTELLATION_CONFIG.connectionDistance
      const mouseRadius = isMobile
        ? CONSTELLATION_CONFIG.mobileMouseRadius
        : CONSTELLATION_CONFIG.mouseRadius

      context.clearRect(0, 0, width, height)
      context.globalAlpha = 1
      context.filter = 'none'
      drawConnections(connectionDistance)
      drawPointerConnections(mouseRadius)

      for (const particle of particles) {
        context.globalAlpha = particle.opacity
        context.fillStyle = particleColor
        context.shadowColor = particleColor
        context.shadowBlur = particle.glow * CONSTELLATION_CONFIG.glowIntensity
        context.beginPath()
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        context.fill()
      }

      context.globalAlpha = 1
      context.shadowBlur = 0
    }

    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect()
      const nextWidth = Math.max(1, bounds.width)
      const nextHeight = Math.max(1, bounds.height)
      const previousWidth = width
      const previousHeight = height
      const isMobile = nextWidth <= CONSTELLATION_CONFIG.mobileBreakpoint
      const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        isMobile ? CONSTELLATION_CONFIG.mobilePixelRatio : CONSTELLATION_CONFIG.maxPixelRatio,
      )
      const targetCount = isMobile
        ? CONSTELLATION_CONFIG.mobileParticleCount
        : CONSTELLATION_CONFIG.particleCount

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
      if (particles.length > targetCount) particles.length = targetCount
      while (particles.length < targetCount) particles.push(createParticle())

      if (reducedMotion) draw()
    }

    const drawFrame = (time) => {
      if (!lastTime) lastTime = time
      const delta = Math.min((time - lastTime) / 1000, 0.05)
      lastTime = time
      elapsed += delta

      const response = 1 - Math.exp(-delta * CONSTELLATION_CONFIG.mouseSmoothing)
      const isMobile = width <= CONSTELLATION_CONFIG.mobileBreakpoint
      const mouseRadius = isMobile
        ? CONSTELLATION_CONFIG.mobileMouseRadius
        : CONSTELLATION_CONFIG.mouseRadius
      const mouseDirection = CONSTELLATION_CONFIG.mouseMode === 'attract' ? -1 : 1

      for (const particle of particles) {
        const naturalVelocityX = particle.baseVelocityX
          + Math.sin(elapsed * particle.driftRate + particle.phase) * particle.wander
        const naturalVelocityY = particle.baseVelocityY
          + Math.cos(elapsed * particle.driftRate + particle.phase) * particle.wander
        let targetVelocityX = naturalVelocityX
        let targetVelocityY = naturalVelocityY

        if (pointer.active) {
          const deltaX = particle.x - pointer.x
          const deltaY = particle.y - pointer.y
          const distance = Math.hypot(deltaX, deltaY)

          if (distance > 0 && distance < mouseRadius) {
            const influence = (1 - distance / mouseRadius) ** 2
            const force = CONSTELLATION_CONFIG.mouseStrength * influence * mouseDirection
            targetVelocityX += (deltaX / distance) * force
            targetVelocityY += (deltaY / distance) * force
          }
        }

        particle.velocityX += (targetVelocityX - particle.velocityX) * response
        particle.velocityY += (targetVelocityY - particle.velocityY) * response
        particle.x += particle.velocityX * delta
        particle.y += particle.velocityY * delta

        const margin = particle.size * 3
        if (particle.x < -margin) particle.x = width + margin
        else if (particle.x > width + margin) particle.x = -margin
        if (particle.y < -margin) particle.y = height + margin
        else if (particle.y > height + margin) particle.y = -margin
      }

      draw()
      frameId = window.requestAnimationFrame(drawFrame)
    }

    const updateParticleColor = () => {
      if (CONSTELLATION_CONFIG.color) return
      particleColor = window.getComputedStyle(canvas).color
      if (reducedMotion) draw()
    }

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') {
        pointer.active = false
        return
      }

      pointer.x = event.clientX
      pointer.y = event.clientY
      pointer.active = true
    }

    const handlePointerLeave = () => {
      pointer.active = false
    }

    const handlePointerOut = (event) => {
      if (!event.relatedTarget) handlePointerLeave()
    }

    const handleMotionPreferenceChange = (event) => {
      reducedMotion = event.matches

      if (reducedMotion) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
        pointer.active = false
        lastTime = 0
        draw()
      } else if (!document.hidden && !frameId) {
        lastTime = 0
        frameId = window.requestAnimationFrame(drawFrame)
      }
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
        pointer.active = false
      } else if (!reducedMotion && !frameId) {
        lastTime = 0
        frameId = window.requestAnimationFrame(drawFrame)
      }
    }

    const themeObserver = new MutationObserver(updateParticleColor)
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas, { passive: true })
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerout', handlePointerOut, { passive: true })
    window.addEventListener('blur', handlePointerLeave)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    motionPreference.addEventListener('change', handleMotionPreferenceChange)

    if (!reducedMotion && !document.hidden) {
      frameId = window.requestAnimationFrame(drawFrame)
    }

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerout', handlePointerOut)
      window.removeEventListener('blur', handlePointerLeave)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      motionPreference.removeEventListener('change', handleMotionPreferenceChange)
      themeObserver.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} className="constellation-network" aria-hidden="true" />
}

export default ConstellationNetwork
