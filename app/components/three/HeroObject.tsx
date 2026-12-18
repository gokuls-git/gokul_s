/* eslint-disable react/no-unknown-property -- React Three Fiber props are Three.js object properties. */
import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import { Color, EdgesGeometry, IcosahedronGeometry, type Group } from 'three';

import { readToken } from '~/utils/device';

interface HeroObjectProps {
  /** Hero scroll progress from 0 to 1, written by the GSAP scene. */
  progress: MutableRefObject<number>;
  onReady: () => void;
}

/** Pointer position from -1 to 1, tracked on the window because the canvas ignores events. */
function usePointer() {
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
  return pointer;
}

function Crystal({ progress }: Pick<HeroObjectProps, 'progress'>) {
  const group = useRef<Group>(null);
  const ring = useRef<Group>(null);
  const pointer = usePointer();

  const colors = useMemo(
    () => ({
      volt: new Color(readToken('--volt', '#ffb02e')),
      cool: new Color(readToken('--cool', '#8fa8c8')),
      body: new Color(readToken('--raised', '#151715')),
    }),
    [],
  );
  const geometry = useMemo(() => new IcosahedronGeometry(1.5, 1), []);
  const edges = useMemo(() => new EdgesGeometry(geometry), [geometry]);

  useEffect(
    () => () => {
      geometry.dispose();
      edges.dispose();
    },
    [geometry, edges],
  );

  useFrame((_, delta) => {
    const node = group.current;
    if (!node) return;
    const scroll = progress.current;
    const ease = 1 - Math.exp(-delta * 3);

    // Idle turn, pointer tilt and scroll spin all add up.
    node.rotation.y += delta * 0.12;
    node.rotation.x += (pointer.current.y * 0.35 + scroll * 1.2 - node.rotation.x) * ease;
    node.position.x += (pointer.current.x * 0.25 - node.position.x) * ease;
    node.position.y += (-pointer.current.y * 0.15 + scroll * 1.6 - node.position.y) * ease;
    const scale = 1 + scroll * 0.6;
    node.scale.setScalar(node.scale.x + (scale - node.scale.x) * ease);

    if (ring.current) {
      ring.current.rotation.z += delta * 0.18;
      ring.current.rotation.x = 1.15 + pointer.current.y * 0.12;
    }
  });

  return (
    <group ref={group}>
      <mesh geometry={geometry}>
        <meshStandardMaterial color={colors.body} metalness={0.85} roughness={0.32} flatShading />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={colors.volt} transparent opacity={0.85} />
      </lineSegments>
      <group ref={ring}>
        <mesh>
          <torusGeometry args={[2.35, 0.006, 8, 160]} />
          <meshBasicMaterial color={colors.volt} transparent opacity={0.55} />
        </mesh>
      </group>
      <pointLight position={[3, 2.5, 3]} intensity={18} color={colors.volt} />
      <pointLight position={[-3.5, -1.5, 2]} intensity={10} color={colors.cool} />
      <ambientLight intensity={0.15} />
    </group>
  );
}

/** The hero's WebGL object. Loaded lazily and only on capable devices. */
export default function HeroObject({ progress, onReady }: HeroObjectProps) {
  const wrapper = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);

  // Stop rendering entirely while the hero is off screen.
  useEffect(() => {
    const element = wrapper.current;
    if (!element) return undefined;
    const observer = new IntersectionObserver(([entry]) =>
      setOnScreen(Boolean(entry?.isIntersecting)),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapper} className="h-full w-full">
      <Canvas
        dpr={[1, 1.75]}
        frameloop={onScreen ? 'always' : 'never'}
        camera={{ position: [0, 0, 7], fov: 35 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={onReady}
      >
        <Crystal progress={progress} />
      </Canvas>
    </div>
  );
}
