import Dashboard from "./Dashboard";
import { Canvas } from "@react-three/fiber";
import { ARButton, XR } from "@react-three/xr";
import { Suspense } from "react";
import RAPistola from "./RAPistola";
function ARAngel() {
  return (
    <>
      <Dashboard />
      <ARButton />
      <Canvas>
        <XR>
            {/* El suspense espera hasta que cargue el modelo */}
          <Suspense fallback={null}>
            <RAPistola />
          </Suspense>
        </XR>
      </Canvas>
    </>
  );
}

export default ARAngel;
