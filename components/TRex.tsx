import { forwardRef, useMemo } from "react";
import { Group, MeshStandardMaterial } from "three";
import { useFrame } from "@react-three/fiber";

type TRexProps = {
  animationOffset?: number;
};

export const TRex = forwardRef<Group, TRexProps>(function TRex(
  { animationOffset = 0 },
  ref
) {
  const material = useMemo(
    () =>
      new MeshStandardMaterial({
        color: "#7fb077",
        roughness: 0.6,
        metalness: 0.05
      }),
    []
  );

  const secondaryMaterial = useMemo(
    () =>
      new MeshStandardMaterial({
        color: "#f1c27d",
        roughness: 0.4,
        metalness: 0.05
      }),
    []
  );

  useFrame(({ clock }, delta) => {
    if (!(ref && "current" in ref) || !ref.current) return;
    const group = ref.current;
    const t = clock.getElapsedTime() + animationOffset;
    const walkCycle = Math.sin(t * 2) * 0.6;

    group.rotation.y = Math.sin(t * 0.6) * 0.1;
    group.position.y = Math.sin(t * 3) * 0.05 + 0.02;

    group.getObjectByName("left-thigh")!.rotation.x = walkCycle;
    group.getObjectByName("right-thigh")!.rotation.x = -walkCycle;
    group.getObjectByName("left-calf")!.rotation.x = Math.max(0, -walkCycle);
    group.getObjectByName("right-calf")!.rotation.x = Math.max(0, walkCycle);

    group.getObjectByName("left-arm")!.rotation.x = Math.cos(t * 2) * 0.4 - 0.6;
    group.getObjectByName("right-arm")!.rotation.x =
      Math.cos(t * 2 + Math.PI) * 0.4 - 0.6;

    group.getObjectByName("neck")!.rotation.x = Math.sin(t * 1.5) * 0.05;
    group.getObjectByName("head")!.rotation.x = Math.sin(t * 1.8) * 0.07;
    group.getObjectByName("tail-base")!.rotation.y = Math.sin(t * 1.2) * 0.25;
    group.getObjectByName("tail-mid")!.rotation.y =
      Math.sin(t * 1.2 + 0.6) * 0.2;
    group.getObjectByName("tail-tip")!.rotation.y =
      Math.sin(t * 1.2 + 1.0) * 0.15;
  });

  return (
    <group ref={ref}>
      <group name="hips" position={[0, 0.35, 0]}>
        <mesh material={material} castShadow receiveShadow>
          <boxGeometry args={[0.8, 0.45, 0.45]} />
        </mesh>

        <group name="tail-base" position={[-0.45, 0.05, 0]}>
          <mesh material={material} castShadow>
            <cylinderGeometry args={[0.18, 0.3, 0.7, 12]} />
          </mesh>
          <group name="tail-mid" position={[0, -0.35, 0]}>
            <mesh material={material} castShadow>
              <cylinderGeometry args={[0.14, 0.22, 0.6, 10]} />
            </mesh>
            <group name="tail-tip" position={[0, -0.3, 0]}>
              <mesh material={material} castShadow>
                <cylinderGeometry args={[0.04, 0.15, 0.7, 10]} />
              </mesh>
            </group>
          </group>
        </group>

        <group name="left-thigh" position={[0.25, -0.2, 0.17]}>
          <mesh material={material} castShadow>
            <capsuleGeometry args={[0.1, 0.35, 10, 16]} />
          </mesh>
          <group name="left-calf" position={[0, -0.26, 0]}>
            <mesh material={material} castShadow>
              <capsuleGeometry args={[0.08, 0.24, 10, 16]} />
            </mesh>
            <mesh material={secondaryMaterial} castShadow position={[0, -0.22, 0]}>
              <boxGeometry args={[0.18, 0.06, 0.28]} />
            </mesh>
          </group>
        </group>

        <group name="right-thigh" position={[0.25, -0.2, -0.17]}>
          <mesh material={material} castShadow>
            <capsuleGeometry args={[0.1, 0.35, 10, 16]} />
          </mesh>
          <group name="right-calf" position={[0, -0.26, 0]}>
            <mesh material={material} castShadow>
              <capsuleGeometry args={[0.08, 0.24, 10, 16]} />
            </mesh>
            <mesh material={secondaryMaterial} castShadow position={[0, -0.22, 0]}>
              <boxGeometry args={[0.18, 0.06, 0.28]} />
            </mesh>
          </group>
        </group>
      </group>

      <group name="torso" position={[0.35, 0.55, 0]}>
        <mesh material={material} castShadow>
          <capsuleGeometry args={[0.2, 0.8, 16, 32]} />
        </mesh>

        <group name="neck" position={[0.45, 0.1, 0]} rotation={[0.4, 0, 0]}>
          <mesh material={material} castShadow>
            <capsuleGeometry args={[0.12, 0.38, 12, 20]} />
          </mesh>
          <group name="head" position={[0.25, 0.15, 0]} rotation={[-0.2, 0, 0]}>
            <mesh material={material} castShadow>
              <boxGeometry args={[0.42, 0.22, 0.25]} />
            </mesh>
            <mesh
              material={secondaryMaterial}
              castShadow
              position={[0.18, -0.08, 0]}
            >
              <boxGeometry args={[0.28, 0.12, 0.24]} />
            </mesh>
            <mesh material={secondaryMaterial} position={[0.15, 0.08, 0.12]}>
              <sphereGeometry args={[0.03, 16, 16]} />
            </mesh>
            <mesh material={secondaryMaterial} position={[0.15, 0.08, -0.12]}>
              <sphereGeometry args={[0.03, 16, 16]} />
            </mesh>
          </group>
        </group>

        <group name="left-arm" position={[0.1, -0.05, 0.22]} rotation={[-0.6, 0, 0]}>
          <mesh material={material} castShadow>
            <capsuleGeometry args={[0.04, 0.18, 8, 12]} />
          </mesh>
          <mesh material={secondaryMaterial} castShadow position={[0, -0.16, 0]}>
            <capsuleGeometry args={[0.035, 0.12, 8, 12]} />
          </mesh>
        </group>

        <group
          name="right-arm"
          position={[0.1, -0.05, -0.22]}
          rotation={[-0.6, 0, 0]}
        >
          <mesh material={material} castShadow>
            <capsuleGeometry args={[0.04, 0.18, 8, 12]} />
          </mesh>
          <mesh material={secondaryMaterial} castShadow position={[0, -0.16, 0]}>
            <capsuleGeometry args={[0.035, 0.12, 8, 12]} />
          </mesh>
        </group>
      </group>
    </group>
  );
});
