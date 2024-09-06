<<<<<<< HEAD
import * as THREE from 'three';
import { useEffect, useRef } from "react";

export function Main3DRenderer() {
    const refContainer = useRef(null);
    const renderer = useRef(null);
    const scene = useRef(new THREE.Scene());
    const camera = useRef(new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000));
    const cube = useRef(null);

    useEffect(() => {
        // Initialize the renderer only once
        if (!renderer.current) {
            renderer.current = new THREE.WebGLRenderer();
        }

        // Set renderer size
        renderer.current.setSize(window.innerWidth, window.innerHeight);

        // Append renderer's DOM element to ref container
        if (refContainer.current && !refContainer.current.hasChildNodes()) {
            refContainer.current.appendChild(renderer.current.domElement);
        }

        // Create a cube only once
        if (!cube.current) {
            const geometry = new THREE.BoxGeometry(1, 1, 1);
            const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
            cube.current = new THREE.Mesh(geometry, material);
            scene.current.add(cube.current);
        }

        // Set camera position
        camera.current.position.z = 5;

        // Animation loop
        const animate = () => {
            requestAnimationFrame(animate);
            cube.current.rotation.x += 0.01;
            cube.current.rotation.y += 0.01;
            renderer.current.render(scene.current, camera.current);
        };

        animate();

        // Handle window resize
        const handleResize = () => {
            const width = window.innerWidth;
            const height = window.innerHeight;
            renderer.current.setSize(width, height);
            camera.current.aspect = width / height;
            camera.current.updateProjectionMatrix();
        };

        window.addEventListener('resize', handleResize);

        // Clean up when the component unmounts
        return () => {
            window.removeEventListener('resize', handleResize);
            if (refContainer.current) {
                refContainer.current.removeChild(renderer.current.domElement);
            }
        };
    }, []);

    return <div ref={refContainer}></div>;
=======
import {useEffect} from "react";
import * as THREE from "three";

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

    camera.position.z = 5;

    function animate() {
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
>>>>>>> 6896282df571e4ba9469b4dfb2c7a3d2dd17a25f
}
