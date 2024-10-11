import {useEffect} from "react";

export function Main3DRenderer({application}) {
  useEffect(() => {
    const renderer = application.main3DRenderer.renderer;

    const container = document.getElementById("render-3d");
    application.main3DRenderer.setRenderer(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);
    

<<<<<<< HEAD
    return () => {
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);
  return <div id="render-3d"></div>;
=======
        return () => {
        renderer.dispose();
        container.removeChild(renderer.domElement);
        };
    }, []); 
    return <div id="render-3d"></div>;
>>>>>>> fa8bc1b4a7a360e0e10cbf6ec48a933738ad7c0d
}
