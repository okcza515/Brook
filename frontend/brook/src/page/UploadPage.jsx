import React, { useRef, useState } from "react";
import Button from "../component/reusable/Button"; // Your reusable Button component
import * as THREE from 'three';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader';

export function UploadPage() {
  const fileInputRef = useRef(null);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [scene, setScene] = useState(null);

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
      const loader = new STLLoader();
      const geometry = loader.parse(e.target.result);
      geometry.center();  // Center the geometry for proper rotation
      const material = new THREE.MeshBasicMaterial({ color: 0x999999 });
      const mesh = new THREE.Mesh(geometry, material);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      const renderer = new THREE.WebGLRenderer();
      renderer.setSize(window.innerWidth, window.innerHeight);

      const container = document.getElementById("stl-render");
      container.innerHTML = ""; // Clear previous render
      container.appendChild(renderer.domElement);

      camera.position.z = 300;
      camera.position.y = 90;
      scene.add(mesh);
      mesh.rotation.x = -90
      setScene(scene);

      const animate = () => {
        mesh.rotation.z += 0.005;
        renderer.render(scene, camera);
        requestAnimationFrame(animate);
      };
      animate();
    };
    reader.readAsArrayBuffer(file);
  };

  const loadNIFTIFile = (file) => {}
  const loadDICOMFile = (file) => {}

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  return (
    <div>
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

      <div id="stl-render" style={{ width: "400px", height: "400px", marginTop: "20px" }}></div>
    </div>
  );
}