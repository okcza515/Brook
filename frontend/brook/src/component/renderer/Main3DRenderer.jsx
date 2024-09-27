<<<<<<< HEAD
import { useEffect } from "react";
import * as THREE from "three";

export function Main3DRenderer({ application }) {
  console.log(application);
  useEffect(() => {
    // console.log(application.main3DRenderer);
    // const scene = new THREE.Scene();
    // const camera = new THREE.PerspectiveCamera(
    //   75,
    //   window.innerWidth / window.innerHeight,
    //   0.1,
    //   1000
    // );
    // const renderer = new THREE.WebGLRenderer();

    // const geometry = new THREE.BoxGeometry(1, 1, 1);
    // const material = new THREE.MeshBasicMaterial({color: 0x00ff00});
    // const cube = new THREE.Mesh(geometry, material);
    // scene.add(cube);

    // camera.position.z = 5;
    const scene = application.main3DRenderer.scene;
    const camera = application.main3DRenderer.camera;
    const renderer = application.main3DRenderer.renderer;
    const cube = application.main3DRenderer.cube;

    function animate() {
      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;
      renderer.render(scene, camera);
    }
=======
import {useEffect} from "react";

export function Main3DRenderer({application}) {
  useEffect(() => {
    const renderer = application.main3DRenderer.renderer;
>>>>>>> d77d24d811b4ddefd6912d75726dacac330e5ff4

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
