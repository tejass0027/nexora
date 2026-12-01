"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { QuadraticBezierLine, Stars } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";

const R = 2; // globe radius

/* ───────────────────────── helpers ───────────────────────── */

function latLon(lat: number, lon: number, r = R) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  );
}

/** Evenly spread points over a sphere (Fibonacci lattice). */
function fibonacciSphere(count: number, r = R) {
  const positions = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = golden * i;
    positions[i * 3] = Math.cos(theta) * radius * r;
    positions[i * 3 + 1] = y * r;
    positions[i * 3 + 2] = Math.sin(theta) * radius * r;
  }
  return positions;
}

/** Arc control point lifted above the surface, higher for longer arcs. */
function arcMid(a: THREE.Vector3, b: THREE.Vector3) {
  const dist = a.distanceTo(b);
  return a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(R + 0.35 + dist * 0.32);
}

/* ───────────────────────── data ───────────────────────── */

const hubs = [
  { label: "Students", lat: 18, lon: 72 },
  { label: "Colleges", lat: 34, lon: 150 },
  { label: "Industry", lat: -8, lon: 10 },
];

const nodes: [number, number][] = [
  [42, 60], [12, 96], [-20, 48], [28, 118], [55, 20], [-30, 100],
  [5, 135], [-12, -20], [38, -10], [-38, 30], [20, 170], [60, 110],
];

/* ───────────────────────── pieces ───────────────────────── */

function Atmosphere() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        uniforms: { glowColor: { value: new THREE.Color("#3478e0") } },
        vertexShader: /* glsl */ `
          varying vec3 vNormal;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: /* glsl */ `
          uniform vec3 glowColor;
          varying vec3 vNormal;
          void main() {
            float intensity = pow(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.4);
            gl_FragColor = vec4(glowColor, 1.0) * intensity * 0.85;
          }`,
      }),
    [],
  );
  return (
    <mesh scale={1.16}>
      <sphereGeometry args={[R, 64, 64]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

function DotSphere({ count }: { count: number }) {
  const positions = useMemo(() => fibonacciSphere(count, R * 1.002), [count]);
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#b5d3fa"
        transparent
        opacity={0.9}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Arc({ start, end, speed, reduce }: { start: THREE.Vector3; end: THREE.Vector3; speed: number; reduce: boolean }) {
  // drei's line exposes its material; we slide the dash pattern along the arc.
  const ref = useRef<{ material: { dashOffset: number } } | null>(null);
  const mid = useMemo(() => arcMid(start, end), [start, end]);
  useFrame((_, delta) => {
    if (!reduce && ref.current) ref.current.material.dashOffset -= delta * speed;
  });
  return (
    <>
      {/* faint full path */}
      <QuadraticBezierLine start={start} end={end} mid={mid} color="#5b9bf0" lineWidth={1} transparent opacity={0.4} />
      {/* travelling light */}
      <QuadraticBezierLine
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ref={ref as any}
        start={start}
        end={end}
        mid={mid}
        color="#cfe2ff"
        lineWidth={2.2}
        dashed
        dashScale={1}
        dashSize={0.35}
        gapSize={2.4}
        transparent
        opacity={0.95}
      />
    </>
  );
}

function Pulse({ position, color = "#5b9bf0", size = 0.045, delay = 0, reduce }: {
  position: THREE.Vector3;
  color?: string;
  size?: number;
  delay?: number;
  reduce: boolean;
}) {
  const halo = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!halo.current) return;
    const t = reduce ? 0.5 : (Math.sin(clock.elapsedTime * 2.2 + delay) + 1) / 2;
    halo.current.scale.setScalar(1 + t * 1.6);
    (halo.current.material as THREE.MeshBasicMaterial).opacity = 0.45 * (1 - t) + 0.05;
  });
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[size, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh ref={halo}>
        <sphereGeometry args={[size * 2.2, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.4} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

/**
 * Moves the plain-DOM hub labels to follow their points on screen, and fades
 * each one out as its point turns to the back of the globe.
 */
function LabelProjector({
  anchors,
  labels,
}: {
  anchors: RefObject<(THREE.Object3D | null)[]>;
  labels: RefObject<(HTMLDivElement | null)[]>;
}) {
  const { camera, size } = useThree();
  const world = useMemo(() => new THREE.Vector3(), []);
  const toCamera = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    anchors.current.forEach((anchor, i) => {
      const el = labels.current[i];
      if (!anchor || !el) return;
      anchor.getWorldPosition(world);
      const facing = world.clone().normalize().dot(toCamera.copy(camera.position).normalize());
      world.project(camera);
      const x = (world.x * 0.5 + 0.5) * size.width;
      const y = (-world.y * 0.5 + 0.5) * size.height;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -150%)`;
      el.style.opacity = String(THREE.MathUtils.clamp((facing - 0.1) * 3, 0, 1));
    });
  });
  return null;
}

function OrbitRing({ radius, tilt, speed, reduce }: { radius: number; tilt: [number, number, number]; speed: number; reduce: boolean }) {
  const sat = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!sat.current) return;
    const t = reduce ? 1.2 : clock.elapsedTime * speed;
    sat.current.position.set(Math.cos(t) * radius, Math.sin(t) * radius, 0);
  });
  return (
    <group rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, 0.006, 8, 200]} />
        <meshBasicMaterial color="#5b9bf0" transparent opacity={0.55} />
      </mesh>
      <mesh ref={sat}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshBasicMaterial color="#cfe2ff" />
      </mesh>
    </group>
  );
}

function Globe({
  reduce,
  dense,
  anchors,
}: {
  reduce: boolean;
  dense: boolean;
  anchors: RefObject<(THREE.Object3D | null)[]>;
}) {
  const group = useRef<THREE.Group>(null);
  const hubPoints = useMemo(() => hubs.map((h) => latLon(h.lat, h.lon)), []);
  const nodePoints = useMemo(() => nodes.map(([la, lo]) => latLon(la, lo)), []);

  // Every node links to its nearest hub, and the hubs link to each other.
  const arcs = useMemo(() => {
    const list: [THREE.Vector3, THREE.Vector3][] = [
      [hubPoints[0], hubPoints[1]],
      [hubPoints[1], hubPoints[2]],
      [hubPoints[2], hubPoints[0]],
    ];
    nodePoints.forEach((n, i) => {
      const hub = hubPoints[i % hubPoints.length];
      list.push([n, hub]);
    });
    return list;
  }, [hubPoints, nodePoints]);

  useFrame((state, delta) => {
    if (!group.current) return;
    if (!reduce) group.current.rotation.y += delta * 0.07;
    // Gentle tilt toward the pointer.
    const targetX = 0.32 + state.pointer.y * 0.18;
    const targetZ = -state.pointer.x * 0.08;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, 0.04);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, targetZ, 0.04);
  });

  return (
    <group ref={group} rotation={[0.32, -1.1, 0]}>
      {/* Solid core hides the back of the globe so it reads as 3D */}
      <mesh>
        <sphereGeometry args={[R * 0.985, 64, 64]} />
        <meshBasicMaterial color="#040b1c" />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[R * 1.004, 3]} />
        <meshBasicMaterial color="#2f6cb8" wireframe transparent opacity={0.05} />
      </mesh>
      <DotSphere count={dense ? 1600 : 800} />
      <Atmosphere />
      {arcs.map(([a, b], i) => (
        <Arc key={i} start={a} end={b} speed={0.55 + (i % 4) * 0.12} reduce={reduce} />
      ))}
      {nodePoints.map((p, i) => (
        <Pulse key={`n${i}`} position={p} size={0.03} delay={i} reduce={reduce} />
      ))}
      {hubPoints.map((p, i) => (
        <group key={`h${i}`}>
          <Pulse position={p} size={0.06} color="#93bdf6" delay={i * 1.7} reduce={reduce} />
          <object3D
            position={p.clone().normalize().multiplyScalar(R + 0.1)}
            ref={(el) => {
              anchors.current[i] = el;
            }}
          />
        </group>
      ))}
    </group>
  );
}

export default function NetworkGlobe({ className }: { className?: string }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const anchors = useRef<(THREE.Object3D | null)[]>([]);
  const labels = useRef<(HTMLDivElement | null)[]>([]);
  const [visible, setVisible] = useState(true);
  const [reduce, setReduce] = useState(false);
  const [dense, setDense] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduce(mq.matches);
      setDense(window.innerWidth >= 768);
    };
    update();
    mq.addEventListener("change", update);
    // Stop rendering while the hero is scrolled out of view.
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "100px" });
    if (wrapper.current) io.observe(wrapper.current);
    return () => {
      mq.removeEventListener("change", update);
      io.disconnect();
    };
  }, []);

  return (
    <div ref={wrapper} className={`relative ${className ?? ""}`} aria-hidden="true">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 8.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Stars radius={60} depth={40} count={dense ? 1800 : 700} factor={2.2} saturation={0} fade speed={reduce ? 0 : 0.6} />
        <group rotation={[0, 0, 0.36]}>
          <OrbitRing radius={2.75} tilt={[1.25, 0.2, 0]} speed={0.35} reduce={reduce} />
          <OrbitRing radius={3.05} tilt={[1.1, -0.45, 0.3]} speed={-0.22} reduce={reduce} />
        </group>
        <Globe reduce={reduce} dense={dense} anchors={anchors} />
        <LabelProjector anchors={anchors} labels={labels} />
      </Canvas>
      {hubs.map((h, i) => (
        <div
          key={h.label}
          ref={(el) => {
            labels.current[i] = el;
          }}
          className="pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-full border border-white/15 bg-abyss/70 px-3 py-1 text-[11px] font-semibold tracking-wide text-white opacity-0 shadow-[0_8px_24px_-8px_rgb(52_120_224/0.9)] backdrop-blur-md will-change-transform"
        >
          <span className="mr-1.5 inline-block size-1.5 rounded-full bg-azure-400 align-middle shadow-[0_0_8px_2px_rgb(91_155_240/0.9)]" />
          {h.label}
        </div>
      ))}
    </div>
  );
}
