import {useEffect} from "react";
import * as THREE from "three";

export function Main3DRenderer({application}) {
    console.log(application);
    useEffect(() => {
        const renderer = application.Main3DRenderer.renderer;
        const container = document.getElementById("render.3d");
        application.Main3DRenderer.setRenderer(window.innerWidth, window.innerHeight);
        container.appendChild(renderer.domElement);

    return () => {
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []); 
  return <div id="render-3d"></div>;
}