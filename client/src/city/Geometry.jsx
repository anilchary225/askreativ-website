import { useLayoutEffect, useRef } from "react";
import { Object3D } from "three";

// Positions and dimensions are in metres. Rotation is around the Y axis.
export function BoxBatch({ boxes, color, material, casts = false, signal = false }) {
  const mesh = useRef(null);
  useLayoutEffect(() => {
    if (!mesh.current) return;
    const transform = new Object3D();
    for (const [index, [x, y, z, width, height, depth, rotation = 0]] of boxes.entries()) {
      transform.position.set(x, y, z);
      transform.rotation.set(0, rotation, 0);
      transform.scale.set(width, height, depth);
      transform.updateMatrix();
      mesh.current.setMatrixAt(index, transform.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
    mesh.current.computeBoundingSphere();
  }, [boxes]);

  if (!boxes.length) return null;
  return (
    <instancedMesh userData={{signal}} ref={mesh} args={[undefined, undefined, boxes.length]} castShadow={casts} receiveShadow>
      <boxGeometry />
      <meshStandardMaterial color={color} {...material} />
    </instancedMesh>
  );
}

export function Block({ position, size, color, children, ...props }) {
  return (
    <mesh position={position} castShadow receiveShadow {...props}>
      <boxGeometry args={size} />
      {children ?? <meshStandardMaterial color={color} roughness={0.77} />}
    </mesh>
  );
}

export function seedGenerator(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
