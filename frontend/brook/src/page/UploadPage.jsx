import React, { useRef, useState } from "react";
import Button from "../component/reusable/Button";
import * as THREE from 'three';
import '../styles/uploadPage.css'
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
      geometry.computeBoundingBox();
      const boundingBox = geometry.boundingBox;
      const yOffset = boundingBox.min.y;
      const material = new THREE.MeshMatcapMaterial();

      const container = document.getElementsByClassName("stl-render");
      console.log(container)
      for (let i = 0; i < container.length; i++) {
        const mesh = new THREE.Mesh(geometry, material);
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xbfe3dd);
        const light = new THREE.AmbientLight(0x404040, 1);
        scene.add(light);
        const camera = new THREE.PerspectiveCamera(
          75,
          4 / 3,
          0.1,
          1000
        );
        const renderer = new THREE.WebGLRenderer();
        renderer.setSize(container[i].offsetWidth, container[i].offsetHeight);

        // Appending rendered to each container
        container[i].innerHTML = ""; // Clear previous render
        container[i].appendChild(renderer.domElement);
        mesh.rotation.x = -90 * Math.PI / 180;
        mesh.position.set(0, -yOffset, 0);
        camera.position.set(0, 90, 300);
        scene.add(mesh);

        // Adjust camera view for cross-sections
        switch (i) {
          case 0:
            // X-axis view (YZ-plane)
            camera.position.set(300, 0, 0);
            break;
          case 1:
            // Y-axis view (XZ-plane)
            camera.position.set(0, 300, 0);
            break;
          case 2:
            // Z-axis view (XY-plane)
            camera.position.set(0, 0, 300);
            break;
          case 3:
            const controls = new OrbitControls(camera, renderer.domElement);
            controls.update();
            break;
        }
        camera.lookAt(mesh.position);
        const gridHelper = new THREE.GridHelper(1000, 10);
        scene.add(gridHelper);

        const animate = () => {
          renderer.render(scene, camera);
          requestAnimationFrame(animate);
        };
        animate();
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const loadNIFTIFile = (file) => { }
  const loadDICOMFile = (file) => { }

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  return (
    <div style={{ alignContent: "center" }}>
      <h1 style={{textAlign: "center"}}> Upload Page </h1>
      <div style={{ display: "flex" }}>
        <div className="containers">
          <div className="stl-render" id="stl-render" />
          <div className="stl-render" id="stl-render" />
          <div className="stl-render" id="stl-render" />
          <div className="stl-render" id="stl-render" />
        </div>
        <div className="info-box">
          <div id="upload-button">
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
          <h2 style={{margin: "30px 0 10px 0"}}> Patient Information</h2>
          <p>Name: xxxxxx</p>
          <p>Age: xxxxxx</p>
          <p>ID: xxxxxx</p>
        </div>
      </div>
    </div>
  );
}