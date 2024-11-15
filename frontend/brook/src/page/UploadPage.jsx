import React, { useRef, useState } from "react";
import Button from "../component/reusable/Button";
import * as THREE from 'three';
import '../styles/uploadPage.css'
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function UploadPage() {
  const fileInputRef = useRef(null);
  const [activeProcess, setActiveProcess] = useState("Pre-processing");
  const [isUpload, setIsUpload] = useState(false);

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
        scene.background = new THREE.Color(0xecfffa);
        // const light = new THREE.AmbientLight(0x404040, 1);
        // scene.add(light);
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
    setIsUpload(true)
  };

  const loadNIFTIFile = (file) => { }
  const loadDICOMFile = (file) => { }

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  return (
    <div>
      <div className="top-bar">
        <div
          className={`top-bar-item ${activeProcess === "Pre-processing" ? "active" : "passive"}`}
        >
          Pre-processing
        </div>
        <div
          className={`top-bar-item ${activeProcess === "Processing" ? "active" : "passive"}`}
        >
          Processing
        </div>
        <div
          className={`top-bar-item ${activeProcess === "Post-processing" ? "active" : "passive"}`}
        >
          Post-processing
        </div>
      </div>
      <div className="page-box">
      <Button className="page-button active" disabled>Upload</Button>
      <Button className="page-button" disabled>Segmentation</Button>
      <Button className="page-button" disabled>Clean</Button>
      </div>
      <div className="box-container">
        <div className="toolsbox">
          <Button className="tool-button" disabled>Marker</Button>
          <Button className="tool-button" disabled>Section</Button>
          <Button className="tool-button" disabled>Plane</Button>
          <Button className="tool-button" disabled>Dimension</Button>
        </div>
        <div className="render-container">
          <div className={`${isUpload ? "stl-render" : ""}`} id="stl-render" />
          <div className={`${isUpload ? "stl-render" : ""}`} id="stl-render" />
          <div className={`${isUpload ? "stl-render" : ""}`} id="stl-render" />
          <div className={`${isUpload ? "stl-render" : ""}`} id="stl-render" />
        </div>
        <div className="info-box">
          <div className="button-container">
            <input
              type="file"
              ref={fileInputRef}
              className="hidden-input"
              accept=".stl,.nii,.dicom,.dcm"
              onChange={handleFileUpload}
            />
            <Button className="upload-button" onClick={triggerFileInput}>
              Upload 3D File
            </Button>
          </div>
          <br />
          {
            isUpload ? (
              <>
                <h2> Patient Information</h2>
                <div className="textbox">
                  <p>Name: xxxxxx</p>
                  <p>Age: xxxxxx</p>
                  <p>ID: xxxxxx</p>
                </div>
              </>
            ) : null
          }
        </div>
      </div>
      <div className="instruction-box">
        <h2>Instructions</h2>
        <div className="textbox">
          <p>1. Click on "Upload 3D File" to upload your STL, NIFTI, or DICOM file.</p>
          <p>2. The 3D model will be displayed in multiple views.</p>
          <p>3. Make sure the file is in a supported format.</p>
        </div>
      </div>
    </div>
  );
}