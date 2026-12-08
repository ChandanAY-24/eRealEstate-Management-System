import {
  Compass,
  Eye,
  Layers,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { NeuBadge } from '@/components/ui/NeuPrimitives'
import { getPropertyDemoImage } from '@/data/landingMedia'
import { formatINR } from '@/lib/utils'

export type CameraPresetId = 'orbit' | 'penthouse' | 'aerial'

interface HotspotDef {
  id: string
  label: string
  detail: string
  metric: string
  position: [number, number, number]
  cameraPos: [number, number, number]
  targetPos: [number, number, number]
}

const HOTSPOTS: HotspotDef[] = [
  {
    id: 'penthouse',
    label: 'Cantilevered Sky Deck',
    detail: 'Private infinity plunge pool & double-height glass pavilion',
    metric: '4,850 sq.ft',
    position: [1.35, 2.35, 0.9],
    cameraPos: [4.8, 3.6, 5.2],
    targetPos: [0.4, 1.8, 0.2],
  },
  {
    id: 'avm',
    label: 'AI AVM Valuation',
    detail: '94% buyer match · +11.4% YoY micro-market appreciation',
    metric: '₹14.80 Cr',
    position: [-1.45, 1.35, 1.05],
    cameraPos: [-5.4, 2.8, 5.6],
    targetPos: [-0.3, 1.1, 0.2],
  },
  {
    id: 'rera',
    label: 'RERA Verified Core',
    detail: 'MahaRERA P51800047219 · Escrow & title audit complete',
    metric: '100% Clear',
    position: [0.1, 0.55, -1.25],
    cameraPos: [4.2, 2.4, -6.2],
    targetPos: [0, 0.9, 0],
  },
]

const CAMERA_PRESETS: Record<
  CameraPresetId,
  { label: string; pos: [number, number, number]; target: [number, number, number] }
> = {
  orbit: { label: 'Exterior Orbit', pos: [6.8, 3.8, 7.2], target: [0, 1.15, 0] },
  penthouse: { label: 'Penthouse Deck', pos: [4.4, 3.4, 4.8], target: [0.3, 1.9, 0.2] },
  aerial: { label: 'Blueprint Aerial', pos: [0.2, 8.6, 4.2], target: [0, 0.8, 0] },
}

interface ProjectedPin {
  id: string
  x: number
  y: number
  visible: boolean
}

interface LuxuryVilla3DSceneProps {
  featuredTitle?: string
  featuredCity?: string
  featuredPriceINR?: number
  lightingMode?: 'morning' | 'night'
  variant?: 'card' | 'hero-bleed'
  onInspectProperty?: () => void
}

export function LuxuryVilla3DScene({
  featuredTitle = 'The Crest Sky-Villa · Worli Sea Face',
  featuredCity = 'Mumbai',
  featuredPriceINR = 148000000,
  lightingMode = 'night',
  variant = 'card',
  onInspectProperty,
}: LuxuryVilla3DSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  const [webglFailed, setWebglFailed] = useState(false)
  const [autoRotate, setAutoRotate] = useState(() =>
    typeof window !== 'undefined'
      ? !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : true,
  )
  const [activePreset, setActivePreset] = useState<CameraPresetId>('orbit')
  const [activeHotspotId, setActiveHotspotId] = useState<string>('penthouse')
  const [pins, setPins] = useState<ProjectedPin[]>([])

  // Mutable refs for smooth animation loop without re-creating WebGL context
  const autoRotateRef = useRef(autoRotate)
  const lightingModeRef = useRef(lightingMode)
  const desiredCamPosRef = useRef(new THREE.Vector3(...CAMERA_PRESETS.orbit.pos))
  const desiredTargetRef = useRef(new THREE.Vector3(...CAMERA_PRESETS.orbit.target))
  const pointerOffsetRef = useRef({ x: 0, y: 0 })
  const dragStateRef = useRef<{
    dragging: boolean
    lastX: number
    lastY: number
    azimuthDelta: number
    polarDelta: number
  }>({
    dragging: false,
    lastX: 0,
    lastY: 0,
    azimuthDelta: 0,
    polarDelta: 0,
  })

  useEffect(() => {
    autoRotateRef.current = autoRotate
  }, [autoRotate])

  useEffect(() => {
    lightingModeRef.current = lightingMode
  }, [lightingMode])

  const selectPreset = (preset: CameraPresetId) => {
    setActivePreset(preset)
    const cfg = CAMERA_PRESETS[preset]
    desiredCamPosRef.current.set(...cfg.pos)
    desiredTargetRef.current.set(...cfg.target)
    dragStateRef.current.azimuthDelta = 0
    dragStateRef.current.polarDelta = 0
  }

  const focusHotspot = (spot: HotspotDef) => {
    setActiveHotspotId(spot.id)
    setAutoRotate(false)
    desiredCamPosRef.current.set(...spot.cameraPos)
    desiredTargetRef.current.set(...spot.targetPos)
    dragStateRef.current.azimuthDelta = 0
    dragStateRef.current.polarDelta = 0
  }

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      setWebglFailed(true)
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      40,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      100,
    )
    camera.position.copy(desiredCamPosRef.current)
    const currentTarget = desiredTargetRef.current.clone()
    camera.lookAt(currentTarget)

    // --- Architectural Luxury Lighting ---
    const ambient = new THREE.AmbientLight(0xfff4e0, 0.75)
    scene.add(ambient)

    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x292524, 0.7)
    scene.add(hemi)

    const keyLight = new THREE.DirectionalLight(0xffe7ba, 2.1)
    keyLight.position.set(8, 12, 7)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(1024, 1024)
    keyLight.shadow.camera.near = 1
    keyLight.shadow.camera.far = 30
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.95)
    rimLight.position.set(-7, 5, -6)
    scene.add(rimLight)

    const warmInteriorLight = new THREE.PointLight(0xf59e0b, 2.4, 9)
    warmInteriorLight.position.set(0, 1.5, 0.3)
    scene.add(warmInteriorLight)

    // --- Architectural Materials ---
    const travertineMat = new THREE.MeshStandardMaterial({
      color: 0xeae4d7,
      roughness: 0.65,
      metalness: 0.05,
    })
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x16181d,
      roughness: 0.28,
      metalness: 0.45,
    })
    const champagneGoldMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.22,
      metalness: 0.88,
    })
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x93c5fd,
      roughness: 0.08,
      metalness: 0.1,
      transmission: 0.55,
      transparent: true,
      opacity: 0.72,
    })
    const warmGlowMat = new THREE.MeshStandardMaterial({
      color: 0xfde68a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.75,
      roughness: 0.3,
    })
    const poolWaterMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
      roughness: 0.08,
      metalness: 0.35,
      transparent: true,
      opacity: 0.86,
    })

    // --- Procedural Luxury Sky-Villa Group ---
    const villaGroup = new THREE.Group()
    scene.add(villaGroup)

    const addBox = (
      w: number,
      h: number,
      d: number,
      mat: THREE.Material,
      x: number,
      y: number,
      z: number,
      castShadow = true,
    ) => {
      const geo = new THREE.BoxGeometry(w, h, d)
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(x, y, z)
      mesh.castShadow = castShadow
      mesh.receiveShadow = true
      villaGroup.add(mesh)
      return mesh
    }

    // Plinth & landscaped podium
    addBox(5.2, 0.22, 4.4, obsidianMat, 0, -0.11, 0, false)
    addBox(4.8, 0.14, 4.0, travertineMat, 0, 0.07, 0)

    // Ground Floor Pavilion + Warm Interior Core
    addBox(3.4, 0.92, 2.6, glassMat, -0.2, 0.6, -0.15)
    addBox(2.5, 0.78, 1.9, warmGlowMat, -0.2, 0.56, -0.15, false)
    addBox(4.1, 0.12, 3.0, travertineMat, 0, 1.12, 0.05) // 1st Floor Cantilever Slab

    // Second Level Cantilevered Suite (Offset right for modernist asymmetry)
    addBox(3.1, 0.88, 2.3, glassMat, 0.45, 1.62, 0.15)
    addBox(2.2, 0.72, 1.65, warmGlowMat, 0.45, 1.58, 0.15, false)
    addBox(4.3, 0.12, 2.8, obsidianMat, 0.35, 2.12, 0.2) // 2nd Floor Roofline

    // Penthouse Crown Pavilion
    addBox(2.0, 0.76, 1.7, glassMat, -0.35, 2.56, -0.15)
    addBox(1.4, 0.62, 1.2, warmGlowMat, -0.35, 2.52, -0.15, false)
    addBox(2.7, 0.1, 2.2, travertineMat, -0.3, 2.98, -0.1)

    // Champagne Gold Architectural Louvers & Columns
    for (let i = -1.6; i <= 1.6; i += 0.8) {
      addBox(0.05, 0.96, 0.05, champagneGoldMat, i, 0.62, 1.32)
    }
    for (let i = -0.6; i <= 1.8; i += 0.6) {
      addBox(0.045, 0.9, 0.045, champagneGoldMat, i, 1.62, 1.42)
    }
    // Gold Trim Accent Band on Cantilever
    addBox(4.34, 0.035, 2.84, champagneGoldMat, 0.35, 2.18, 0.2, false)

    // Cantilevered Infinity Pool on Sky Deck
    const poolMesh = addBox(1.55, 0.08, 1.1, poolWaterMat, 1.35, 2.22, 0.9, false)
    // Pool coping rim
    addBox(1.68, 0.06, 1.22, travertineMat, 1.35, 2.18, 0.9, false)

    // Ground Infinity Water Feature
    addBox(1.9, 0.06, 1.1, poolWaterMat, 1.4, 0.15, 1.35, false)

    // Blueprint Holographic Grid beneath podium
    const gridHelper = new THREE.GridHelper(16, 24, 0xd4af37, 0x3f7d5c)
    gridHelper.position.y = -0.24
    const gridMats = Array.isArray(gridHelper.material)
      ? gridHelper.material
      : [gridHelper.material]
    gridMats.forEach((m) => {
      m.transparent = true
      m.opacity = 0.22
    })
    scene.add(gridHelper)

    // Subtle floating architectural light particles
    const particleCount = 72
    const pGeo = new THREE.BufferGeometry()
    const pPositions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 11
      pPositions[i * 3 + 1] = Math.random() * 4.8 + 0.2
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 11
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3))
    const pMat = new THREE.PointsMaterial({
      color: 0xd4af37,
      size: 0.045,
      transparent: true,
      opacity: 0.55,
    })
    const particles = new THREE.Points(pGeo, pMat)
    scene.add(particles)

    // --- Resize Observer ---
    const handleResize = () => {
      if (!container) return
      const w = Math.max(container.clientWidth, 1)
      const h = Math.max(container.clientHeight, 1)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h, false)
    }
    handleResize()
    const resizeObs = new ResizeObserver(handleResize)
    resizeObs.observe(container)

    // --- Offscreen Pause via IntersectionObserver ---
    let isVisible = true
    const visObs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.05 },
    )
    visObs.observe(container)

    // --- Animation Loop ---
    let rafId = 0
    let orbitAngle = 0.55
    let lastTime = performance.now()
    const startTime = lastTime
    const projVec = new THREE.Vector3()

    const animate = () => {
      rafId = window.requestAnimationFrame(animate)
      const now = performance.now()
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      if (!isVisible) return

      const elapsed = (now - startTime) / 1000

      if (autoRotateRef.current && !dragStateRef.current.dragging) {
        orbitAngle += dt * 0.22
      }

      // Subtle pool & particle motion graphics + Morning/Night lighting lerp
      const isMorning = lightingModeRef.current === 'morning'
      ambient.intensity = THREE.MathUtils.lerp(ambient.intensity, isMorning ? 1.25 : 0.45, 0.06)
      keyLight.intensity = THREE.MathUtils.lerp(keyLight.intensity, isMorning ? 2.85 : 0.95, 0.06)
      rimLight.intensity = THREE.MathUtils.lerp(rimLight.intensity, isMorning ? 0.65 : 1.15, 0.06)
      warmInteriorLight.intensity = THREE.MathUtils.lerp(warmInteriorLight.intensity, isMorning ? 0.5 : 4.6, 0.06)
      warmGlowMat.emissiveIntensity = THREE.MathUtils.lerp(warmGlowMat.emissiveIntensity, isMorning ? 0.15 : 1.35, 0.06)

      poolMesh.position.y = 2.22 + Math.sin(elapsed * 2.1) * 0.006
      particles.rotation.y = elapsed * 0.03

      // Compute camera target position with orbital + pointer parallax + drag
      const basePos = desiredCamPosRef.current
      const radius = Math.hypot(basePos.x, basePos.z)
      const baseAngle = Math.atan2(basePos.z, basePos.x)
      const totalAngle =
        (autoRotateRef.current ? orbitAngle : baseAngle) +
        dragStateRef.current.azimuthDelta +
        pointerOffsetRef.current.x * 0.14

      const targetY = THREE.MathUtils.clamp(
        basePos.y +
          dragStateRef.current.polarDelta +
          pointerOffsetRef.current.y * 0.35,
        1.1,
        10.0,
      )

      const targetCamVec = new THREE.Vector3(
        Math.cos(totalAngle) * radius,
        targetY,
        Math.sin(totalAngle) * radius,
      )

      camera.position.lerp(targetCamVec, 0.07)
      currentTarget.lerp(desiredTargetRef.current, 0.08)
      camera.lookAt(currentTarget)

      renderer.render(scene, camera)

      // Project 3D hotspots to 2D overlay coordinates (skip HUD safe zones)
      const w = container.clientWidth
      const h = container.clientHeight
      const topSafeMargin = w < 640 ? 92 : 58
      const bottomSafeMargin = w < 640 ? 205 : 125
      const nextPins: ProjectedPin[] = HOTSPOTS.map((spot) => {
        projVec.set(...spot.position)
        projVec.project(camera)
        const x = (projVec.x * 0.5 + 0.5) * w
        const y = (-projVec.y * 0.5 + 0.5) * h
        const visible =
          projVec.z < 1 &&
          projVec.z > -1 &&
          y > topSafeMargin &&
          y < h - bottomSafeMargin &&
          x > 36 &&
          x < w - 36
        return {
          id: spot.id,
          x,
          y,
          visible,
        }
      })
      setPins(nextPins)
    }

    animate()

    return () => {
      window.cancelAnimationFrame(rafId)
      resizeObs.disconnect()
      visObs.disconnect()
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose()
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose())
          } else {
            obj.material.dispose()
          }
        }
      })
      renderer.dispose()
    }
  }, [])

  const activeSpot =
    HOTSPOTS.find((s) => s.id === activeHotspotId) ?? HOTSPOTS[0]

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1
        const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1
        pointerOffsetRef.current = { x: nx, y: -ny }

        if (dragStateRef.current.dragging) {
          const dx = e.clientX - dragStateRef.current.lastX
          const dy = e.clientY - dragStateRef.current.lastY
          dragStateRef.current.lastX = e.clientX
          dragStateRef.current.lastY = e.clientY
          dragStateRef.current.azimuthDelta -= dx * 0.008
          dragStateRef.current.polarDelta = THREE.MathUtils.clamp(
            dragStateRef.current.polarDelta + dy * 0.015,
            -1.6,
            2.8,
          )
        }
      }}
      onPointerDown={(e) => {
        dragStateRef.current.dragging = true
        dragStateRef.current.lastX = e.clientX
        dragStateRef.current.lastY = e.clientY
      }}
      onPointerUp={() => {
        dragStateRef.current.dragging = false
      }}
      onPointerLeave={() => {
        dragStateRef.current.dragging = false
        pointerOffsetRef.current = { x: 0, y: 0 }
      }}
      className={
        variant === 'hero-bleed'
          ? 'relative h-full w-full overflow-hidden select-none cursor-grab active:cursor-grabbing'
          : 'relative h-[380px] sm:h-[460px] lg:h-[510px] w-full overflow-hidden rounded-[26px] border border-[var(--luxury-gold)]/30 bg-gradient-to-br from-[#0e131b] via-[#131a24] to-[#1a1612] shadow-[0_24px_64px_-18px_rgba(0,0,0,0.65)] select-none cursor-grab active:cursor-grabbing'
      }
    >
      {/* Subtle Blueprint Corner Framing (card variant only) */}
      {variant === 'card' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(212,175,55,0.14),transparent_55%),radial-gradient(circle_at_20%_80%,rgba(63,125,92,0.16),transparent_50%)]"
        />
      )}

      {!webglFailed ? (
        <canvas
          ref={canvasRef}
          aria-label="Interactive 3D Luxury Real Estate Architectural Model"
          className="block h-full w-full"
        />
      ) : (
        <img
          src={getPropertyDemoImage(featuredCity).src}
          alt={getPropertyDemoImage(featuredCity).alt}
          className="h-full w-full object-cover opacity-80"
        />
      )}

      {/* Top HUD Bar (card variant only) */}
      {variant === 'card' && (
        <>
          <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>LIVE 3D ARCHITECTURAL VIEWPORT</span>
          <span className="hidden sm:inline text-white/50">·</span>
          <span className="hidden sm:inline text-[var(--luxury-gold)]">
            Drag to Orbit
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-1.5">
          {(Object.keys(CAMERA_PRESETS) as CameraPresetId[]).map((presetKey) => (
            <button
              key={presetKey}
              type="button"
              onClick={() => selectPreset(presetKey)}
              className={`min-h-[34px] rounded-full px-3 text-[11px] font-semibold transition-all cursor-pointer backdrop-blur-md ${
                activePreset === presetKey
                  ? 'bg-[var(--luxury-gold)] text-[#111317] shadow-sm'
                  : 'border border-white/15 bg-black/50 text-white/85 hover:bg-black/75'
              }`}
            >
              {CAMERA_PRESETS[presetKey].label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setAutoRotate((prev) => !prev)}
            aria-label={autoRotate ? 'Pause 3D orbit' : 'Resume 3D orbit'}
            className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/15 bg-black/55 text-white/90 hover:bg-black/80 backdrop-blur-md cursor-pointer"
          >
            {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => {
              setAutoRotate(true)
              selectPreset('orbit')
            }}
            aria-label="Reset 3D camera"
            className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/15 bg-black/55 text-white/90 hover:bg-black/80 backdrop-blur-md cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Projected 3D Interactive Hotspots */}
      {!webglFailed &&
        pins.map((pin) => {
          if (!pin.visible) return null
          const spot = HOTSPOTS.find((h) => h.id === pin.id)
          if (!spot) return null
          const isSelected = activeHotspotId === spot.id
          return (
            <button
              key={spot.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                focusHotspot(spot)
              }}
              style={{
                transform: `translate3d(${pin.x}px, ${pin.y}px, 0) translate(-50%, -50%)`,
              }}
              className={`absolute top-0 left-0 z-10 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors backdrop-blur-md cursor-pointer ${
                isSelected
                  ? 'border border-[var(--luxury-gold)] bg-[#111317]/90 text-[var(--luxury-gold)] shadow-[0_0_20px_rgba(212,175,55,0.35)]'
                  : 'border border-white/20 bg-black/60 text-white/90 hover:bg-black/85'
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isSelected ? 'bg-[var(--luxury-gold)] animate-ping' : 'bg-emerald-400'
                }`}
              />
              <span className="hidden sm:inline">{spot.label}</span>
              <span className="font-mono-num text-[10px] opacity-85">
                {spot.metric}
              </span>
            </button>
          )
        })}

      {/* Bottom Luxury Telemetry Overlay Card */}
      <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="pointer-events-auto max-w-md rounded-2xl border border-white/15 bg-black/65 p-3.5 text-white backdrop-blur-xl space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <NeuBadge tone="amber" className="bg-[var(--luxury-gold)]/20 text-[var(--luxury-gold)] border-[var(--luxury-gold)]/40">
              <Sparkles className="h-3 w-3" />
              {activeSpot.label}
            </NeuBadge>
            <span className="font-mono-num text-xs font-bold text-emerald-400">
              {activeSpot.metric}
            </span>
          </div>
          <p className="font-display text-sm font-bold leading-snug">
            {featuredTitle}
          </p>
          <p className="text-[11px] text-white/75 leading-relaxed">
            {activeSpot.detail}
          </p>
        </div>

        <div className="pointer-events-auto flex items-center gap-2 self-start sm:self-end">
          <div className="rounded-2xl border border-white/15 bg-black/65 px-3.5 py-2 text-white backdrop-blur-xl">
            <p className="text-[10px] uppercase tracking-wider text-white/60">
              Guide Price
            </p>
            <p className="font-mono-num text-sm font-bold text-[var(--luxury-gold)]">
              {formatINR(featuredPriceINR)}
            </p>
          </div>
          {onInspectProperty && (
            <button
              type="button"
              onClick={onInspectProperty}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl bg-[var(--luxury-gold)] px-4 text-xs font-bold text-[#111317] shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" />
              Explore Residences
            </button>
          )}
        </div>
      </div>
      </>
      )}

      {/* Subtle corner icon */}
      <div className="pointer-events-none hidden lg:flex absolute bottom-4 right-4 opacity-0">
        <Compass className="h-4 w-4" />
        <Layers className="h-4 w-4" />
        <Maximize2 className="h-4 w-4" />
        <ShieldCheck className="h-4 w-4" />
      </div>
    </div>
  )
}
