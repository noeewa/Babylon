import './App.css'
import './index.css'
import { useEffect, useRef } from 'react';
import { Engine, Scene, ArcRotateCamera, HemisphericLight, Vector3, MeshBuilder, StandardMaterial, Texture, Color3, ImageProcessingConfiguration } from "@babylonjs/core";
import { useState } from 'react'


function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [Show, setShow] = useState(false);
  const handleclick = () => {
    setShow(prev => !prev)
    return;
  }

  useEffect(()=>{
    if (!Show) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const engine = new Engine(canvas, false);
    const scene = new Scene(engine);

    const camera = new ArcRotateCamera(
      "camera", 
      Math.PI /2, 
      Math.PI / 4, 
      6, Vector3.Zero(), 
      scene
    );
    camera.attachControl(canvas, true);
    camera.wheelPrecision = 100;

    new HemisphericLight("light", new Vector3(1, 1, 0), scene);

    const sphere = MeshBuilder.CreateSphere("sphere", { diameter: 2 }, scene);
    sphere.position.y = 1;
    //Box
    const box = MeshBuilder.CreateBox("box", { size: 2 }, scene);
    box.position.y = 4; // letakkan kotak di atas bola

    const boxMaterial = new StandardMaterial("boxMat", scene);
    
    boxMaterial.diffuseColor = new Color3(1, 1, 1); 
    boxMaterial.diffuseTexture = new Texture("/Texture/dry_decay_leaves_diff_2k.jpg", scene);

    scene.imageProcessingConfiguration.toneMappingType = ImageProcessingConfiguration.TONEMAPPING_ACES;

    box.material = boxMaterial;

    MeshBuilder.CreateGround("ground", { width: 6, height: 6 }, scene);

    engine.runRenderLoop(() => {
    scene.render();
    });

    return () => engine.dispose();
  },[Show])

  return (
    <>
      <button
        className='absolute z-10 w-full'
        onClick={handleclick}
      >
      {Show ? "On" : "Off"}
      </button>
      {Show &&
        <div className='fc bg-black'>
          <canvas className='canvas' ref={canvasRef} style={{ width: "100vw", height: "100vh" }} />
        </div>
      }
        
    </>
  )
}

export default App
