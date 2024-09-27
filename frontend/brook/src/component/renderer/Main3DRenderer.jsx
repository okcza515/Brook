import {useEffect} from "react";

export function Main3DRenderer({application}) {
  useEffect(() => {
    const renderer = application.main3DRenderer.renderer;

    const container = document.getElementById("render-3d");
    application.main3DRenderer.setRenderer(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);
    

        return () => {
        renderer.dispose();
        container.removeChild(renderer.domElement);
        };
    }, []); 
    return <div id="render-3d"></div>;
}
