import HeroText from "../components/HeroText";
import ParallaxBg from "../components/ParallaxBg";
import { Canvas } from "@react-three/fiber";
import { Astronaut } from "../components/Astronaut";
import { OrbitControls, Lightformer } from "@react-three/drei";

const Hero = () => {
  return (
    // <section className="flex items-start justify-center md:items-start md:justify-start min-h-screen overflow-hidden c-space">
    <section className="flex items-start justify-center md:items-start md:justify-start min-h-screen overflow-hidden c-space">
      <HeroText />
      <ParallaxBg />
      <figure
        className="absolute inset-0"
        style={{ width: "100vw", height: "100vh" }}
      >
        <Canvas camera={{ position: [3, 1, 3] }}>
          
          <Astronaut scale={2} position={[1, -1.2, 1]} />
          {/* <ambientLight intensity={1.5} /> */}
          <directionalLight position={[5, 4, 1]} intensity={1.5} />
          <OrbitControls />
        </Canvas>
      </figure>
    </section>
  );
};

export default Hero;
