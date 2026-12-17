import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Sparkles, ContactShadows, OrbitControls, MeshDistortMaterial, Html } from '@react-three/drei'
import * as THREE from 'three'
import { House, Island, Tree } from './Villa'
import { useInView, useIsMobile } from '../../hooks/useMisc'

/** Mounts a Canvas once visible and pauses rendering when off-screen */
export function LazyCanvas({ children, className = '', camera, shadows = false, ...rest }) {
  const [ref, inView] = useInView({ rootMargin: '300px' })
  const mounted = useRef(false)
  if (inView) mounted.current = true
  return (
    <div ref={ref} className={className}>
      {mounted.current && (
        <Canvas
          frameloop={inView ? 'always' : 'never'}
          dpr={[1, 1.6]}
          camera={camera}
          shadows={shadows}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          {...rest}
        >
          {children}
        </Canvas>
      )}
    </div>
  )
}

/* ───────────────────────── HERO: floating island villa ───────────────────────── */

function HeroRig({ progress }) {
  const group = useRef()
  const { camera, pointer } = useThree()
  useFrame((state, dt) => {
    const p = progress?.get?.() ?? 0
    const t = state.clock.elapsedTime
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, -0.55 + pointer.x * 0.25 + p * 1.6 + Math.sin(t * 0.15) * 0.05, 3, dt)
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, pointer.y * -0.05, 3, dt)
    }
    // camera dollies in & down as the hero scrolls
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 21 - p * 8, 4, dt)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 7 - p * 4.2, 4, dt)
    camera.lookAt(0, 0.6 - p * 0.4, 0)
  })
  return (
    <group ref={group}>
      <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.6}>
        <Island />
        <House />
      </Float>
    </group>
  )
}

export function HeroScene({ progress }) {
  const mobile = useIsMobile()
  return (
    <Canvas
      dpr={[1, mobile ? 1.3 : 1.7]}
      shadows={!mobile}
      camera={{ position: [0, 7, 21], fov: mobile ? 48 : 34 }}
      gl={{ antialias: true, alpha: true }}
    >
      <fog attach="fog" args={['#0d2419', 22, 48]} />
      <hemisphereLight args={['#f6e4c2', '#0d2419', 0.9]} />
      <directionalLight
        position={[9, 12, 6]}
        intensity={2.4}
        color="#ffd9a8"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <directionalLight position={[-8, 4, -6]} intensity={0.6} color="#8fb5a0" />
      <group position={[mobile ? 0 : 4.6, mobile ? -0.2 : -0.2, 0]} scale={mobile ? 0.55 : 0.86}>
        <HeroRig progress={progress} />
      </group>
      <Sparkles count={mobile ? 40 : 90} scale={[26, 12, 14]} size={3} speed={0.35} color="#f5d38f" opacity={0.8} />
      <Sparkles count={30} scale={[30, 14, 10]} size={6} speed={0.2} color="#a9bb9b" opacity={0.4} />
    </Canvas>
  )
}

/* ───────────────────────── TOPOGRAPHIC TERRAIN (shader) ───────────────────────── */

const noise = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec2 mod289(vec2 x){return x-floor(x*(1.0/289.0))*289.0;}
vec3 permute(vec3 x){return mod289(((x*34.0)+1.0)*x);}
float snoise(vec2 v){const vec4 C=vec4(0.211324865405187,0.366025403784439,-0.577350269189626,0.024390243902439);
vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);vec2 i1=(x0.x>x0.y)?vec2(1.0,0.0):vec2(0.0,1.0);
vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod289(i);vec3 p=permute(permute(i.y+vec3(0.0,i1.y,1.0))+i.x+vec3(0.0,i1.x,1.0));
vec3 m=max(0.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.0);m=m*m;m=m*m;
vec3 x=2.0*fract(p*C.www)-1.0;vec3 h=abs(x)-0.5;vec3 ox=floor(x+0.5);vec3 a0=x-ox;
m*=1.79284291400159-0.85373472095314*(a0*a0+h*h);vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;
return 130.0*dot(m,g);}
float fbm(vec2 p){float v=0.0;float a=0.5;for(int i=0;i<4;i++){v+=a*snoise(p);p*=2.02;a*=0.5;}return v;}
`

function TerrainMesh({ segments }) {
  const mat = useRef()
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uLow: { value: new THREE.Color('#08180f') },
      uHigh: { value: new THREE.Color('#2b5d42') },
      uLine: { value: new THREE.Color('#d8c4a0') },
    }),
    [],
  )
  useFrame((s) => (uniforms.uTime.value = s.clock.elapsedTime))
  return (
    <mesh rotation={[-Math.PI / 2.35, 0, 0]} position={[0, -2, 0]}>
      <planeGeometry args={[46, 30, segments, segments]} />
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        transparent
        vertexShader={
          noise +
          /* glsl */ `
          uniform float uTime; varying float vH; varying vec2 vUv;
          void main(){ vUv=uv; vec3 p=position;
            float h=fbm(p.xy*0.11+vec2(uTime*0.03,uTime*0.02))*3.2;
            p.z+=h; vH=h;
            gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`
        }
        fragmentShader={
          /* glsl */ `
          uniform vec3 uLow; uniform vec3 uHigh; uniform vec3 uLine; varying float vH; varying vec2 vUv;
          void main(){
            float t=smoothstep(-2.5,2.5,vH);
            vec3 col=mix(uLow,uHigh,t);
            float lines=abs(fract(vH*2.2)-0.5)/fwidth(vH*2.2);
            float l=1.0-min(lines,1.0);
            col=mix(col,uLine,l*0.55);
            float edge=smoothstep(0.0,0.25,vUv.y)*smoothstep(1.0,0.6,vUv.y)*smoothstep(0.0,0.2,vUv.x)*smoothstep(1.0,0.8,vUv.x);
            gl_FragColor=vec4(col,edge);
          }`
        }
      />
    </mesh>
  )
}

export function TerrainScene() {
  const mobile = useIsMobile()
  return (
    <LazyCanvas className="absolute inset-0" camera={{ position: [0, 4, 12], fov: 45 }}>
      <TerrainMesh segments={mobile ? 120 : 220} />
    </LazyCanvas>
  )
}

/* ───────────────────────── CITY GRID with pins ───────────────────────── */

function Blocks({ count = 26 }) {
  const ref = useRef()
  const data = useMemo(() => {
    const arr = []
    for (let x = -count / 2; x < count / 2; x++)
      for (let z = -count / 2; z < count / 2; z++) {
        const d = Math.hypot(x, z)
        if (d > count / 2) continue
        const r = Math.abs(Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1
        if (r < 0.18) continue
        const park = (Math.abs(x - 3) < 2 && Math.abs(z + 2) < 2) || (Math.abs(x + 5) < 2 && Math.abs(z - 4) < 2)
        arr.push({ x: x * 0.9, z: z * 0.9, h: park ? 0.05 : 0.15 + Math.pow(r, 3) * 2.6 * (1 - d / count), park })
      }
    return arr
  }, [count])
  const colors = useMemo(() => {
    const c = new Float32Array(data.length * 3)
    const sand = new THREE.Color('#e8dcc4')
    const park = new THREE.Color('#3f7a58')
    data.forEach((b, i) => (b.park ? park : sand.clone().offsetHSL(0, 0, (b.h % 0.3) * -0.15)).toArray(c, i * 3))
    return c
  }, [data])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  useFrame((s) => {
    data.forEach((b, i) => {
      const wave = Math.sin(s.clock.elapsedTime * 1.2 - Math.hypot(b.x, b.z) * 0.35) * 0.08
      dummy.position.set(b.x, (b.h + wave) / 2, b.z)
      dummy.scale.set(0.72, Math.max(0.04, b.h + wave), 0.72)
      dummy.updateMatrix()
      ref.current.setMatrixAt(i, dummy.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={ref} args={[null, null, data.length]} castShadow receiveShadow>
      <boxGeometry>
        <instancedBufferAttribute attach="attributes-color" args={[colors, 3]} />
      </boxGeometry>
      <meshStandardMaterial vertexColors roughness={0.85} />
    </instancedMesh>
  )
}

function Pin({ position, active, label, onClick }) {
  const ref = useRef()
  useFrame((s) => {
    ref.current.position.y = position[1] + 2.4 + Math.sin(s.clock.elapsedTime * 2 + position[0]) * 0.15
    const target = active ? 1.9 : 1.3
    ref.current.scale.lerp(new THREE.Vector3(target, target, target), 0.12)
  })
  return (
    <group ref={ref} position={position} onClick={onClick} onPointerOver={() => (document.body.style.cursor = 'pointer')} onPointerOut={() => (document.body.style.cursor = '')}>
      <mesh position={[0, 0.9, 0]} castShadow>
        <sphereGeometry args={[0.32, 24, 24]} />
        <meshStandardMaterial color={active ? '#c08a5b' : '#143322'} emissive={active ? '#c08a5b' : '#000'} emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0, 0.45, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.22, 0.6, 24]} />
        <meshStandardMaterial color={active ? '#c08a5b' : '#143322'} />
      </mesh>
      {active && (
        <Html position={[0, 1.7, 0]} center distanceFactor={14} zIndexRange={[10, 0]}>
          <div className="whitespace-nowrap rounded-full bg-forest-950 px-3 py-1.5 text-xs font-medium text-sand-50 shadow-xl">{label}</div>
        </Html>
      )}
    </group>
  )
}

function CityRig() {
  const g = useRef()
  useFrame((s, dt) => {
    g.current.rotation.y += dt * 0.06
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, s.pointer.y * 0.08, 2, dt)
  })
  return g
}

export function CityScene({ pins, active, onSelect }) {
  const mobile = useIsMobile()
  return (
    <LazyCanvas className="absolute inset-0" camera={{ position: [17, 16, 17], fov: mobile ? 44 : 34 }} shadows={!mobile}>
      <hemisphereLight args={['#fff4dc', '#143322', 1]} />
      <directionalLight position={[8, 14, 4]} intensity={2} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-14} shadow-camera-right={14} shadow-camera-top={14} shadow-camera-bottom={-14} />
      <CityGroup pins={pins} active={active} onSelect={onSelect} mobile={mobile} />
    </LazyCanvas>
  )
}
function CityGroup({ pins, active, onSelect, mobile }) {
  const g = CityRig()
  return (
    <group ref={g} position={[0, -2.2, 0]} scale={mobile ? 0.62 : 0.8}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, -0.01, 0]}>
        <circleGeometry args={[13, 64]} />
        <meshStandardMaterial color="#d8c4a0" />
      </mesh>
      <Blocks count={mobile ? 20 : 26} />
      {pins.map((p, i) => (
        <Pin key={p.label} position={p.pos} label={p.label} active={active === i} onClick={() => onSelect(i)} />
      ))}
      {[
        [8, 0, -6],
        [-9, 0, 2],
        [3, 0, 9],
        [-4, 0, -9],
        [9, 0, 5],
      ].map((p, i) => (
        <Tree key={i} position={p} scale={0.8} tall={i % 2 === 0} />
      ))}
    </group>
  )
}

/* ───────────────────────── ORGANIC ORB (CTA) ───────────────────────── */

function Orb() {
  const ref = useRef()
  useFrame((s, dt) => {
    ref.current.rotation.y += dt * 0.15
    ref.current.position.x = THREE.MathUtils.damp(ref.current.position.x, s.pointer.x * 0.6, 2, dt)
    ref.current.position.y = THREE.MathUtils.damp(ref.current.position.y, s.pointer.y * 0.4, 2, dt)
  })
  return (
    <Float speed={2} floatIntensity={1.2}>
      <mesh ref={ref} scale={2.3}>
        <icosahedronGeometry args={[1, 40]} />
        <MeshDistortMaterial color="#2b5d42" emissive="#0d2419" roughness={0.15} metalness={0.25} distort={0.38} speed={1.8} />
      </mesh>
    </Float>
  )
}

export function OrbScene() {
  return (
    <LazyCanvas className="absolute inset-0" camera={{ position: [0, 0, 8], fov: 40 }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 5, 5]} intensity={2.5} color="#ffe2b8" />
      <directionalLight position={[-5, -2, -3]} intensity={1.6} color="#c08a5b" />
      <pointLight position={[0, 0, 4]} intensity={8} color="#a9bb9b" />
      <Orb />
      <Sparkles count={60} scale={[10, 6, 4]} size={3} speed={0.3} color="#e8dcc4" />
    </LazyCanvas>
  )
}

/* ───────────────────────── RINGS (page headers) ───────────────────────── */

function Rings() {
  const g = useRef()
  useFrame((s, dt) => {
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, 1.1 + s.pointer.y * 0.2, 2, dt)
    g.current.rotation.z += dt * 0.08
    g.current.children.forEach((c, i) => (c.rotation.z = s.clock.elapsedTime * (0.05 + i * 0.03) * (i % 2 ? -1 : 1)))
  })
  return (
    <group ref={g}>
      {Array.from({ length: 7 }, (_, i) => (
        <mesh key={i} scale={1 + i * 0.55}>
          <torusGeometry args={[2, 0.012 + i * 0.002, 8, 160, Math.PI * (1.2 + (i % 3) * 0.3)]} />
          <meshBasicMaterial color={i % 3 === 0 ? '#c08a5b' : '#a9bb9b'} transparent opacity={0.6 - i * 0.06} />
        </mesh>
      ))}
      <mesh>
        <icosahedronGeometry args={[0.9, 1]} />
        <meshStandardMaterial color="#2b5d42" flatShading emissive="#143322" />
      </mesh>
    </group>
  )
}

export function RingsScene() {
  return (
    <LazyCanvas className="absolute inset-0" camera={{ position: [0, 0, 12], fov: 45 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={2} color="#ffe2b8" />
      <group position={[typeof window !== "undefined" && window.innerWidth < 768 ? 1.5 : 5.5, 0, 0]}>
        <Rings />
      </group>
      <Sparkles count={40} scale={[16, 8, 6]} size={2.5} speed={0.3} color="#e8dcc4" />
    </LazyCanvas>
  )
}

/* ───────────────────────── 3D MODEL VIEWER (detail page) ───────────────────────── */

export function ModelViewer() {
  return (
    <Canvas shadows dpr={[1, 1.7]} camera={{ position: [11, 7, 12], fov: 35 }} gl={{ alpha: true }}>
      <hemisphereLight args={['#fff2d6', '#143322', 1]} />
      <directionalLight position={[8, 12, 6]} intensity={2.2} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={10} shadow-camera-bottom={-10} />
      <group position={[0, -1, 0]}>
        <House />
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[9, 48]} />
          <meshStandardMaterial color="#3f7a58" />
        </mesh>
        {[
          [-5, 0, -3],
          [5, 0, -3.5],
          [-5.5, 0, 2.5],
          [5.8, 0, 2],
          [0, 0, -5.5],
        ].map((p, i) => (
          <Tree key={i} position={p} tall={i % 2 === 0} />
        ))}
        <ContactShadows position={[0, 0.01, 0]} opacity={0.4} scale={20} blur={2} />
      </group>
      <OrbitControls enablePan={false} minDistance={8} maxDistance={24} maxPolarAngle={Math.PI / 2.1} autoRotate autoRotateSpeed={0.6} />
    </Canvas>
  )
}
