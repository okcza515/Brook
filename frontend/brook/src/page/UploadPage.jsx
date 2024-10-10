import React, { useRef, useState } from "react";
import Button from "../component/reusable/Button";
import * as THREE from 'three';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function UploadPage() {
  const fileInputRef = useRef(null);
  // const [scene, setScene] = useState(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const extension = file.name.split('.').pop().toLowerCase();
      if (extension === 'stl') {
        loadSTLFile(file);
      } else if (extension === 'nii') {
        loadNIFTIFile(file);
      } else if (extension === 'dicom' || extension === 'dcm') {
        loadDICOMFile(file);
      } else {
        console.error('Unsupported file format');
      }
    }
  };

  const loadSTLFile = (file) => {
    const reader = new FileReader();
    reader.onload = function (e) {
      // Initialize 3DRenderer
      const loader = new STLLoader();
      const geometry = loader.parse(e.target.result);
      geometry.center();  // Center the geometry for proper rotation
      const material = new THREE.MeshNormalMaterial();
      const mesh = new THREE.Mesh(geometry, material);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      const renderer = new THREE.WebGLRenderer();
      const controls = new OrbitControls(camera, renderer.domElement);
      const container = document.getElementById("stl-render");
      renderer.setSize(container.offsetWidth, container.offsetHeight);

      // Appending rendered to container
      container.innerHTML = ""; // Clear previous render
      container.appendChild(renderer.domElement);
      camera.position.set(0, 90, 300);
      controls.update();

      mesh.rotation.x = -90;
      scene.add(mesh);

      const size = 1000;
      const divisions = 10;

      const gridHelper = new THREE.GridHelper(size, divisions);
      scene.add(gridHelper);
      // setScene(scene);

      const animate = () => {
        // mesh.rotation.z += 0.005;
        renderer.render(scene, camera);
        requestAnimationFrame(animate);
      };
      animate();
    };
    reader.readAsArrayBuffer(file);
  };

  const loadNIFTIFile = (file) => { }
  const loadDICOMFile = (file) => { }

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  return (
    <div>
      <div id="upload-button" style={{ margin: "20px 0 0 20px" }}>
        <input
          type="file"
          ref={fileInputRef}
          style={{ display: "none" }}
          accept=".stl,.nii,.dicom,.dcm"
          onChange={handleFileUpload}
        />
        <Button onClick={triggerFileInput}>
          Upload 3D File
        </Button>
      </div>
      <div id="stl-render" style={{ width: "400px", height: "400px", margin: "20px 0 0 20px" }}></div>
    </div>
  );
}