import { useMemo } from 'react'

/* Procedural low-poly modern villa on a floating island — built entirely from Three.js primitives */

const C = {
  white: '#efe7d6',
  stone: '#c9b68f',
  dark: '#1b2a21',
  glass: '#ffcf8f',
  wood: '#6b4a30',
  grass: '#3f7a58',
  grass2: '#2b5d42',
  soil: '#4a3424',
  rock: '#6a5a48',
  water: '#6fb3a0',
}

export function Tree({ position = [0, 0, 0], scale = 1, color = C.grass, tall = false }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.11, 1, 6]} />
        <meshStandardMaterial color={C.wood} flatShading />
      </mesh>
      {tall ? (
        <>
          <mesh position={[0, 1.4, 0]} castShadow>
            <coneGeometry args={[0.55, 1.4, 7]} />
            <meshStandardMaterial color={color} flatShading />
          </mesh>
          <mesh position={[0, 2.05, 0]} castShadow>
            <coneGeometry args={[0.4, 1.1, 7]} />
            <meshStandardMaterial color={color} flatShading />
          </mesh>
        </>
      ) : (
        <>
          <mesh position={[0, 1.35, 0]} castShadow>
            <icosahedronGeometry args={[0.62, 0]} />
            <meshStandardMaterial color={color} flatShading />
          </mesh>
          <mesh position={[0.22, 1.85, 0.08]} castShadow>
            <icosahedronGeometry args={[0.42, 0]} />
            <meshStandardMaterial color={color} flatShading />
          </mesh>
        </>
      )}
    </group>
  )
}

function Box({ args, position, color, emissive, intensity = 0, opacity, ...rest }) {
  return (
    <mesh position={position} castShadow receiveShadow {...rest}>
      <boxGeometry args={args} />
      <meshStandardMaterial
        color={color}
        emissive={emissive || '#000'}
        emissiveIntensity={intensity}
        transparent={opacity !== undefined}
        opacity={opacity ?? 1}
        roughness={0.75}
      />
    </mesh>
  )
}

export function House({ lights = true }) {
  const mullions = useMemo(() => Array.from({ length: 7 }, (_, i) => -1.65 + i * 0.75), [])
  return (
    <group>
      {/* plinth + terrace */}
      <Box args={[7.2, 0.3, 6.8]} position={[0.2, 0.15, 0.9]} color={C.stone} />
      {/* ground floor */}
      <Box args={[4.4, 1.3, 3]} position={[-0.5, 0.95, -0.3]} color={C.dark} />
      <Box args={[4.2, 1.1, 0.04]} position={[-0.5, 0.95, 1.22]} color={C.glass} emissive={C.glass} intensity={1.3} />
      <Box args={[0.9, 1.3, 2.4]} position={[2.3, 0.95, -0.6]} color={C.white} />
      {/* first slab */}
      <Box args={[6.6, 0.22, 4.2]} position={[0.3, 1.71, 0]} color={C.white} />
      {/* upper glass volume */}
      <Box args={[4.8, 1.2, 2.8]} position={[0.7, 2.42, -0.35]} color={C.glass} emissive={C.glass} intensity={0.9} />
      {mullions.map((x) => (
        <Box key={x} args={[0.05, 1.2, 0.05]} position={[0.7 + x, 2.42, 1.07]} color={C.white} />
      ))}
      {/* roof */}
      <Box args={[7.2, 0.22, 4.6]} position={[0.5, 3.13, -0.1]} color={C.white} />
      {/* balcony rail */}
      <Box args={[6.4, 0.4, 0.03]} position={[0.3, 2.03, 2.06]} color="#cfe4dc" opacity={0.35} />
      {/* columns */}
      {[
        [-2.85, 1.9],
        [3.45, 1.9],
        [3.45, -1.9],
      ].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.95, z]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 1.4, 8]} />
          <meshStandardMaterial color={C.white} />
        </mesh>
      ))}
      {/* pool */}
      <mesh position={[0.9, 0.31, 3.1]} receiveShadow>
        <boxGeometry args={[4, 0.04, 1.7]} />
        <meshStandardMaterial color={C.water} emissive={C.water} emissiveIntensity={0.25} roughness={0.1} metalness={0.3} />
      </mesh>
      {/* loungers */}
      {[-2.3, -1.6].map((x) => (
        <Box key={x} args={[0.45, 0.12, 1.1]} position={[x, 0.38, 3.2]} color={C.white} />
      ))}
      {lights && (
        <>
          <pointLight position={[-0.5, 1, 0.6]} color="#ffb76b" intensity={6} distance={6} />
          <pointLight position={[0.7, 2.4, 0.4]} color="#ffc27d" intensity={5} distance={6} />
        </>
      )}
    </group>
  )
}

export function Island({ radius = 7.2, trees = true }) {
  const rocks = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2
        return { p: [Math.cos(a) * radius * 0.55, -1.4 - (i % 3) * 0.6, Math.sin(a) * radius * 0.55], s: 0.6 + (i % 4) * 0.25 }
      }),
    [radius],
  )
  const forest = useMemo(
    () => [
      [-5.2, 0, -2.4, 1.2, false],
      [-4.4, 0, -4, 1, true],
      [-5.6, 0, 1.2, 0.9, true],
      [4.9, 0, -3.4, 1.3, false],
      [5.7, 0, -0.6, 1, true],
      [3.2, 0, -4.8, 0.9, true],
      [-2.2, 0, -4.9, 1.1, false],
      [5.2, 0, 2.6, 0.8, false],
      [-4.6, 0, 3.6, 1, false],
      [0.8, 0, -5.4, 1, true],
    ],
    [],
  )
  return (
    <group>
      <mesh position={[0, -0.2, 0]} receiveShadow>
        <cylinderGeometry args={[radius, radius * 0.96, 0.4, 14]} />
        <meshStandardMaterial color={C.grass2} flatShading />
      </mesh>
      <mesh position={[0, -2.4, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[radius * 0.96, 4.2, 14]} />
        <meshStandardMaterial color={C.soil} flatShading />
      </mesh>
      {rocks.map((r, i) => (
        <mesh key={i} position={r.p} scale={r.s} rotation={[i, i * 2, 0]}>
          <dodecahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial color={C.rock} flatShading />
        </mesh>
      ))}
      {trees &&
        forest.map(([x, y, z, s, tall], i) => (
          <Tree key={i} position={[x, y, z]} scale={s} tall={tall} color={i % 2 ? C.grass : '#567d45'} />
        ))}
    </group>
  )
}
