import React, { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";

// Noida, Uttar Pradesh, India
const NOIDA_LAT = 28.54;
const NOIDA_LON = 77.39;
// Texture alignment offset (radians) — tweak if the marker should sit elsewhere on the planet
const LON_OFFSET = 0;

const latLonToVector = (lat, lon, radius) => {
  const phi = (lat * Math.PI) / 180;
  const theta = (lon * Math.PI) / 180;
  return [
    radius * Math.cos(phi) * Math.sin(theta + LON_OFFSET),
    radius * Math.sin(phi),
    radius * Math.cos(phi) * Math.cos(theta + LON_OFFSET),
  ];
};

const Earth = ({ located }) => {
  const earth = useGLTF("./planet/scene.gltf");
  const groupRef = useRef();
  const markerRef = useRef();
  const targetRotation = useRef(0);
  const labelShown = useRef(false);
  const [showLabel, setShowLabel] = useState(false);

  const markerPos = latLonToVector(NOIDA_LAT, NOIDA_LON, 2.5);
  const labelPos = [markerPos[0], markerPos[1] + 0.35, markerPos[2]];

  // rotate the globe so that Noida faces the camera
  const computeTargetRotation = () => {
    const camAngle = Math.atan2(-4, 6);
    const markerAngle = Math.atan2(markerPos[0], markerPos[2]);
    return camAngle - markerAngle;
  };

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    if (located) {
      targetRotation.current = computeTargetRotation();
      const current = groupRef.current.rotation.y;
      const next = current + (targetRotation.current - current) * Math.min(delta * 2, 0.08);
      groupRef.current.rotation.y = next;

      if (markerRef.current) {
        markerRef.current.scale.setScalar(
          Math.min(markerRef.current.scale.x + delta * 2, 1)
        );
      }

      if (!labelShown.current && Math.abs(targetRotation.current - next) < 0.02) {
        labelShown.current = true;
        setShowLabel(true);
      }
    }
  });

  return (
    <group ref={groupRef} rotation={[0, 0, 0]}>
      <primitive object={earth.scene} scale={2.5} position-y={0} />

      {located && (
        <group ref={markerRef} scale={0}>
          <mesh position={markerPos}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshBasicMaterial color='#c9a53a' />
          </mesh>
          <mesh position={markerPos} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.1, 0.16, 32]} />
            <meshBasicMaterial color='#c9a53a' transparent opacity={0.6} />
          </mesh>
          <pointLight position={markerPos} color='#c9a53a' intensity={0.8} />
          {showLabel && (
            <Html position={labelPos} center distanceFactor={6}>
              <div
                className='bg-black/80 border border-gold/60 rounded-xl px-3 py-1.5 text-center pointer-events-none'
                style={{
                  transform: "translateY(-10px)",
                  whiteSpace: "nowrap",
                }}
              >
                <p className='text-[#c9a53a] text-[12px] font-bold'>
                  📍 Noida
                </p>
                <p className='text-white/70 text-[10px]'>
                  Uttar Pradesh, India
                </p>
              </div>
            </Html>
          )}
        </group>
      )}
    </group>
  );
};

const EarthCanvas = ({ located = false }) => {
  return (
    <Canvas
      shadows
      frameloop={located ? "always" : "demand"}
      dpr={[1, 2]}
      gl={{ preserveDrawingBuffer: true }}
      camera={{
        fov: 45,
        near: 0.1,
        far: 200,
        position: [-4, 3, 6],
      }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          autoRotate={!located}
          autoRotateSpeed={2}
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Earth located={located} />

        <Preload all />
      </Suspense>
    </Canvas>
  );
};

export default EarthCanvas;