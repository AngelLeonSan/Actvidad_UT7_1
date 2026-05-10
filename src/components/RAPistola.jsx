import { useLoader} from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';

function RAPistola() {
    const gltf = useLoader(GLTFLoader, '/Pistola.glb');
    return (
      <primitive object={gltf.scene} position={[0, -1, -2]} />
    );
  }
  
  export default RAPistola;
