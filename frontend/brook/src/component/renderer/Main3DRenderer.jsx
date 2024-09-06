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
}
