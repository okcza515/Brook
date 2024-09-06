import {useEffect} from "react";
import * as THREE from "three";

<<<<<<< HEAD
export function Main3DRenderer(){

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

    const renderer = new THREE.WebGLRenderer();
    renderer.setSize( window.innerWidth, window.innerHeight );
    renderer.setAnimationLoop( animate );
    document.body.appendChild( renderer.domElement );

    const geometry = new THREE.BoxGeometry( 1, 1, 1 );
    const material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );
    const cube = new THREE.Mesh( geometry, material );
    scene.add( cube );
=======
export function Main3DRenderer({application}) {
  useEffect(() => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer();

    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshBasicMaterial({color: 0x00ff00});
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);
>>>>>>> 6896282df571e4ba9469b4dfb2c7a3d2dd17a25f

    camera.position.z = 5;

    function animate() {
<<<<<<< HEAD

	cube.rotation.x += 0.01;
	cube.rotation.y += 0.01;

	renderer.render( scene, camera );

}

const container = document.getElementById("render-3d")
rennderer.setSize(window,)

    return <div></div>
}
=======
      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;
      renderer.render(scene, camera);
    }

    const container = document.getElementById("render-3d");
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setAnimationLoop(animate);
    container.appendChild(renderer.domElement);

    return () => {
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []); 
  return <div id="render-3d"></div>;
}
>>>>>>> 6896282df571e4ba9469b4dfb2c7a3d2dd17a25f
