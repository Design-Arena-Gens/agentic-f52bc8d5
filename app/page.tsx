"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import { Group } from "three";
import { TRex } from "~/components/TRex";

function Scene() {
  const rexRef = useRef<Group>(null);

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[6, 8, 5]}
        intensity={1.4}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <spotLight
        position={[-6, 6, -4]}
        intensity={1.1}
        angle={0.5}
        penumbra={0.3}
        castShadow
      />
      <TRex ref={rexRef} />
      <ContactShadows
        position={[0, -0.1, 0]}
        scale={8}
        blur={3}
        far={4}
        opacity={0.3}
      />
      <Environment preset="sunset" />
      <OrbitControls enablePan={false} maxDistance={6} minDistance={2.3} />
    </>
  );
}

export default function HomePage() {
  return (
    <main>
      <div>
        <h1>Agentic T-Rex</h1>
        <p>
          Explore a stylized Tyrannosaurus Rex sculpted from primitives and
          brought to life with subtle motion. Drag to orbit and scroll to zoom.
        </p>
      </div>
      <div className="canvas-wrapper">
        <Suspense fallback={null}>
          <Canvas
            shadows
            camera={{ position: [2.8, 1.6, 3.4], fov: 50 }}
            dpr={[1, 2]}
          >
            <Scene />
          </Canvas>
        </Suspense>
      </div>
    </main>
  );
}
