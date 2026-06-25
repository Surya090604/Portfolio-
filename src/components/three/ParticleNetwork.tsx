import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

interface ParticleProps {
  count?: number
}

function Particles({ count = 120 }: ParticleProps) {
  const mesh = useRef<THREE.Points>(null)
  const linesRef = useRef<THREE.LineSegments>(null)
  const mouse = useRef({ x: 0, y: 0 })
  const { viewport } = useThree()

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const { positions, originalPositions } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const originalPositions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 14
      const y = (Math.random() - 0.5) * 8
      const z = (Math.random() - 0.5) * 6
      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z
      originalPositions[i * 3] = x
      originalPositions[i * 3 + 1] = y
      originalPositions[i * 3 + 2] = z
    }
    return { positions, originalPositions }
  }, [count])

  const linePositions = useMemo(() => new Float32Array(count * count * 6), [count])
  const lineColors = useMemo(() => new Float32Array(count * count * 6), [count])

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions.slice(), 3))
    return g
  }, [positions])

  const lineGeo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(linePositions, 3))
    g.setAttribute('color', new THREE.BufferAttribute(lineColors, 3))
    return g
  }, [linePositions, lineColors])

  const particleMat = useMemo(
    () =>
      new THREE.PointsMaterial({
        size: 0.06,
        color: new THREE.Color('#60a5fa'),
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  )

  const lineMat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  )

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    const pts = geo.attributes.position as THREE.BufferAttribute

    // Float particles gently
    for (let i = 0; i < count; i++) {
      const ox = originalPositions[i * 3]
      const oy = originalPositions[i * 3 + 1]
      const oz = originalPositions[i * 3 + 2]
      pts.setXYZ(
        i,
        ox + Math.sin(t * 0.3 + i * 0.7) * 0.12,
        oy + Math.cos(t * 0.4 + i * 0.5) * 0.1,
        oz + Math.sin(t * 0.25 + i) * 0.08
      )
    }
    pts.needsUpdate = true

    // Mouse parallax on the whole mesh
    if (mesh.current) {
      mesh.current.rotation.y += (mouse.current.x * 0.3 - mesh.current.rotation.y) * 0.02
      mesh.current.rotation.x += (-mouse.current.y * 0.15 - mesh.current.rotation.x) * 0.02
    }

    // Update connection lines
    const THRESHOLD = 2.8
    let lineIdx = 0

    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const ax = pts.getX(i), ay = pts.getY(i), az = pts.getZ(i)
        const bx = pts.getX(j), by = pts.getY(j), bz = pts.getZ(j)
        const dist = Math.sqrt((ax - bx) ** 2 + (ay - by) ** 2 + (az - bz) ** 2)

        if (dist < THRESHOLD && lineIdx < linePositions.length / 6 - 1) {
          const alpha = 1 - dist / THRESHOLD
          // Blue-purple gradient based on position
          const t_color = (i + j) / (count * 2)
          const r = 0.31 + t_color * 0.23   // ~0.31 to 0.54
          const g = 0.64 * (1 - t_color * 0.3)
          const b = 0.98

          linePositions[lineIdx * 6] = ax
          linePositions[lineIdx * 6 + 1] = ay
          linePositions[lineIdx * 6 + 2] = az
          linePositions[lineIdx * 6 + 3] = bx
          linePositions[lineIdx * 6 + 4] = by
          linePositions[lineIdx * 6 + 5] = bz

          lineColors[lineIdx * 6] = r * alpha
          lineColors[lineIdx * 6 + 1] = g * alpha
          lineColors[lineIdx * 6 + 2] = b * alpha
          lineColors[lineIdx * 6 + 3] = r * alpha
          lineColors[lineIdx * 6 + 4] = g * alpha
          lineColors[lineIdx * 6 + 5] = b * alpha

          lineIdx++
        }
      }
    }

    // Zero out unused
    for (let k = lineIdx; k < linePositions.length / 6; k++) {
      linePositions[k * 6] = 0; linePositions[k * 6 + 1] = 0; linePositions[k * 6 + 2] = 0
      linePositions[k * 6 + 3] = 0; linePositions[k * 6 + 4] = 0; linePositions[k * 6 + 5] = 0
    }

    const lineAttr = lineGeo.attributes.position as THREE.BufferAttribute
    const colorAttr = lineGeo.attributes.color as THREE.BufferAttribute
    lineAttr.array.set(linePositions)
    colorAttr.array.set(lineColors)
    lineAttr.needsUpdate = true
    colorAttr.needsUpdate = true

    if (linesRef.current) {
      linesRef.current.rotation.y = mesh.current?.rotation.y ?? 0
      linesRef.current.rotation.x = mesh.current?.rotation.x ?? 0
    }
  })

  return (
    <>
      <points ref={mesh} geometry={geo} material={particleMat} />
      <lineSegments ref={linesRef} geometry={lineGeo} material={lineMat} />
    </>
  )
}

export default function ParticleNetwork() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Particles count={100} />
      </Canvas>
    </div>
  )
}
