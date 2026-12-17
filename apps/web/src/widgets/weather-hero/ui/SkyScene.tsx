import { Canvas, useFrame, type RootState } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { AdditiveBlending, CanvasTexture, Color, Object3D, PMREMGenerator, type Group, type InstancedMesh, type PointLight } from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { SkyKind } from '@/entities/weather';

type Props = { sky: SkyKind; isDay: boolean };

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Live 3D sky: a glossy sun or moon, glass clouds, rain, snow and lightning, chosen by the weather. */
export default function SkyScene({ sky, isDay }: Props) {
  const showOrb = sky === 'clear' || sky === 'partly';
  const clouds = sky !== 'clear';
  const dark = sky === 'storm';

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6.5], fov: 38 }}
      gl={{ alpha: true, antialias: true }}
      frameloop={reducedMotion() ? 'demand' : 'always'}
      onCreated={addEnvironment}
      aria-hidden
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} />
      <Rig>
        {!isDay && (sky === 'clear' || sky === 'partly') && <Stars />}
        {showOrb && (isDay ? <Sun position={sky === 'partly' ? [-0.75, 0.55, -0.6] : [0, 0, 0]} /> : <Moon position={sky === 'partly' ? [-0.75, 0.55, -0.6] : [0, 0, 0]} />)}
        {sky === 'cloudy' && <Cloud position={[-0.9, 0.55, -1.2]} scale={0.75} tint="#c7cfdf" phase={2} />}
        {clouds && <Cloud position={sky === 'partly' ? [0.45, -0.35, 0.4] : [0.15, 0.25, 0]} tint={dark ? '#7d859b' : '#ffffff'} />}
        {sky === 'fog' && <Fog />}
        {(sky === 'rain' || sky === 'storm') && <Precipitation kind="rain" />}
        {sky === 'snow' && <Precipitation kind="snow" />}
        {dark && <Lightning />}
      </Rig>
    </Canvas>
  );
}

/** Studio-like reflections for the glossy materials, generated locally (no HDR download). */
function addEnvironment({ gl, scene }: RootState) {
  const pmrem = new PMREMGenerator(gl);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
}

/** Floats the scene and turns it slightly toward the pointer. */
function Rig({ children }: { children: React.ReactNode }) {
  const ref = useRef<Group>(null);
  useFrame(({ pointer, clock }) => {
    const g = ref.current;
    if (!g) return;
    g.rotation.y += (pointer.x * 0.35 - g.rotation.y) * 0.05;
    g.rotation.x += (-pointer.y * 0.2 - g.rotation.x) * 0.05;
    g.position.y = Math.sin(clock.elapsedTime * 0.8) * 0.08;
  });
  return <group ref={ref}>{children}</group>;
}

function useGlowTexture(inner: string) {
  return useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext('2d')!;
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, inner);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return new CanvasTexture(canvas);
  }, [inner]);
}

function Sun({ position }: { position: [number, number, number] }) {
  const glow = useGlowTexture('rgba(255,180,80,0.85)');
  const ref = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.z = clock.elapsedTime * 0.1;
  });
  return (
    <group position={position} ref={ref}>
      <mesh>
        <sphereGeometry args={[1.05, 64, 64]} />
        <meshPhysicalMaterial color="#ffb347" emissive="#ff7a00" emissiveIntensity={0.55} roughness={0.2} clearcoat={1} clearcoatRoughness={0.1} />
      </mesh>
      <sprite scale={4.2}>
        <spriteMaterial map={glow} blending={AdditiveBlending} depthWrite={false} transparent />
      </sprite>
    </group>
  );
}

function Moon({ position }: { position: [number, number, number] }) {
  const glow = useGlowTexture('rgba(170,190,255,0.45)');
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[0.95, 64, 64]} />
        <meshPhysicalMaterial color="#e8ebf7" emissive="#7c8cff" emissiveIntensity={0.12} roughness={0.75} clearcoat={0.4} />
      </mesh>
      {[
        [0.3, 0.35, 0.18],
        [-0.35, -0.1, 0.13],
        [0.1, -0.45, 0.1],
      ].map(([x, y, r], i) => (
        <mesh key={i} position={[x!, y!, Math.sqrt(0.95 ** 2 - x! ** 2 - y! ** 2) - 0.03]}>
          <circleGeometry args={[r!, 32]} />
          <meshStandardMaterial color="#c9cfe6" roughness={1} />
        </mesh>
      ))}
      <sprite scale={3.6}>
        <spriteMaterial map={glow} blending={AdditiveBlending} depthWrite={false} transparent />
      </sprite>
    </group>
  );
}

/** Puffs of frosted glass: [x, y, z, radius]. */
const PUFFS = [
  [-0.95, -0.15, 0, 0.6],
  [-0.35, 0.25, 0.1, 0.8],
  [0.4, 0.15, 0, 0.72],
  [0.95, -0.15, 0.05, 0.55],
  [0, -0.3, 0.35, 0.6],
] as const;

function Cloud({ position, scale = 1, tint, phase = 0 }: { position: [number, number, number]; scale?: number; tint: string; phase?: number }) {
  const ref = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.position.x = position[0] + Math.sin(clock.elapsedTime * 0.4 + phase) * 0.12;
  });
  return (
    <group ref={ref} position={position} scale={scale}>
      {PUFFS.map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[r, 48, 48]} />
          <meshPhysicalMaterial
            color={tint}
            roughness={0.35}
            transmission={0.55}
            thickness={1.2}
            ior={1.25}
            clearcoat={1}
            clearcoatRoughness={0.2}
            iridescence={0.35}
            sheen={1}
            sheenColor="#dfe8ff"
          />
        </mesh>
      ))}
    </group>
  );
}

function Fog() {
  const ref = useRef<Group>(null);
  useFrame(({ clock }) => {
    ref.current?.children.forEach((c, i) => {
      c.position.x = Math.sin(clock.elapsedTime * 0.3 + i * 2) * 0.5;
    });
  });
  return (
    <group ref={ref} position={[0, -0.9, 0.6]}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, -i * 0.32, i * 0.2]} scale={[2.4, 0.16, 0.5]}>
          <sphereGeometry args={[1, 32, 16]} />
          <meshStandardMaterial color="#e2e8f0" transparent opacity={0.45 - i * 0.1} roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

/** Particles fall inside this box under the cloud. */
const AREA = { width: 2.6, top: -0.4, bottom: -2.4, depth: 1.2 };

// Random layouts are made once per page load, outside render, so re-renders never reshuffle them.
const PARTICLE_SEEDS = Array.from({ length: 120 }, () => ({
  x: (Math.random() - 0.5) * AREA.width,
  y: AREA.bottom + Math.random() * (AREA.top - AREA.bottom),
  z: (Math.random() - 0.5) * AREA.depth,
  speed: Math.random(),
  sway: Math.random() * Math.PI * 2,
}));

const STAR_POSITIONS = new Float32Array(Array.from({ length: 120 * 3 }, (_, i) =>
  i % 3 === 0 ? (Math.random() - 0.5) * 7 : i % 3 === 1 ? (Math.random() - 0.5) * 4.5 : -2 - Math.random() * 2,
));

function Precipitation({ kind }: { kind: 'rain' | 'snow' }) {
  const count = kind === 'rain' ? 90 : 120;
  const ref = useRef<InstancedMesh>(null);
  const dummy = useMemo(() => new Object3D(), []);
  // Copy the module-level seeds: positions are mutated every frame.
  const drops = useMemo(() => PARTICLE_SEEDS.slice(0, count).map((d) => ({ ...d, y: d.y })), [count]);
  const speedOf = (d: (typeof drops)[number]) => (kind === 'rain' ? 2.4 + d.speed * 1.2 : 0.3 + d.speed * 0.3);

  useFrame(({ clock }, delta) => {
    const mesh = ref.current;
    if (!mesh) return;
    drops.forEach((d, i) => {
      d.y -= speedOf(d) * Math.min(delta, 0.05);
      if (d.y < AREA.bottom) d.y = AREA.top;
      const sway = kind === 'snow' ? Math.sin(clock.elapsedTime + d.sway) * 0.15 : 0;
      dummy.position.set(d.x + sway, d.y, d.z);
      dummy.rotation.z = kind === 'rain' ? 0.15 : 0;
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      {kind === 'rain' ? <capsuleGeometry args={[0.018, 0.22, 4, 8]} /> : <icosahedronGeometry args={[0.045, 1]} />}
      <meshPhysicalMaterial color={kind === 'rain' ? '#9fd8ff' : '#ffffff'} roughness={0.15} transmission={kind === 'rain' ? 0.6 : 0} emissive={kind === 'snow' ? '#c8d8ff' : '#000000'} emissiveIntensity={0.3} />
    </instancedMesh>
  );
}

function Lightning() {
  const ref = useRef<PointLight>(null);
  const next = useRef(0);
  useFrame(({ clock }) => {
    const light = ref.current;
    if (!light) return;
    const t = clock.elapsedTime;
    if (t > next.current) {
      light.intensity = 60;
      next.current = t + 2 + Math.random() * 4;
    }
    light.intensity *= 0.85;
  });
  return <pointLight ref={ref} position={[0.3, 0.2, 1.5]} color={new Color('#c4b5fd')} intensity={0} distance={8} />;
}

function Stars() {
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[STAR_POSITIONS, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#ffffff" transparent opacity={0.8} sizeAttenuation />
    </points>
  );
}
