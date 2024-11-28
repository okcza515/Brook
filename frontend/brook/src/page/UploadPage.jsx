import React, { useEffect, useRef, useState } from "react";
import Button from "../component/reusable/Button";
import * as THREE from 'three';
import '../styles/uploadPage.css'
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { useApplication } from "../ApplicationContext";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "../component/reusable/Table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../component/reusable/Dialog";

export function UploadPage() {
  const application = useApplication();
  const fileInputRef = useRef(null);
  const [activeProcess, setActiveProcess] = useState("Pre-processing");
  const [isUpload, setIsUpload] = useState(false);
  const [modelList, setModelList] = useState([]);
  const cameraRefs = useRef([]);  // Store references to cameras

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await application.phaseModelHandler.fetchModel(1); // mocked up
        if (response)
          setModelList(response.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, [])

  const handleSelect = (filePath) => {
    // TO BE MODIFIED
  }

  const handleFileUpload = async (event) => {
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
      await application.phaseModelHandler.uploadModel(file);
      console.log('hello')
    }
  };

  const flipCamera = (index) => {
    const camera = cameraRefs.current[index]; // Access the camera reference directly
    
    if (!camera) {
      console.error('Camera not found in container');
      return;
    }
    
    // Flip the camera position based on the index (which corresponds to each box)
    switch (index) {
      case 0:
        camera.position.x = -camera.position.x; // Flip along X-axis
        break;
      case 1:
        camera.position.y = -camera.position.y; // Flip along Y-axis
        break;
      case 2:
        camera.position.z = -camera.position.z; // Flip along Z-axis
        break;
      default:
        console.error('Invalid index for camera flip');
        return;
    }

    // Update the camera view after flipping
    camera.lookAt(new THREE.Vector3(0, 0, 0)); // Ensure the camera looks at the center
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

        // Adjust camera views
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
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              className={isUpload ? "stl-render" : ""}
              id={`stl-render-${index}`}
            >
              {isUpload && (
                <button
                  className={`flip-button ${index % 2 === 0 ? "flip-button-left" : "flip-button-right"}`}
                  onClick={() => flipCamera(index)} // Flip the camera for this index
                >
                  Flip
                </button>
              )}
            </div>
          ))}
          <div className={isUpload ? "stl-render" : ""} id="stl-render" />
        </div>
        <div className="info-box">
          <div className="button-container">
            <Dialog>
              <DialogTrigger asChild>
                <Button>Select model</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Select model</DialogTitle>
                </DialogHeader>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>#</TableHead>
                      <TableHead>Model Name</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {modelList.map((model, index) => {
                      const modelName = model.split("/").pop();
                      return (
                        <TableRow key={index}>
                          <TableCell>{index + 1}</TableCell>
                          <TableCell>{modelName}</TableCell>
                          <TableCell>
                            <Button onClick={() => {handleSelect(model)}}>Select</Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden-input"
                  accept=".stl,.nii,.dicom,.dcm"
                  onChange={handleFileUpload}
                />
                <Button className="upload-button" onClick={triggerFileInput}>
                  Upload new 3D File
                </Button>
              </DialogContent>
            </Dialog>
          </div>
          <br />
          <h2> Patient Information</h2>
          <div className="textbox">
            <p>Name: xxxxxx</p>
            <p>Age: xxxxxx</p>
            <p>ID: xxxxxx</p>
          </div>
        </div>
      </div>
      <div className="instruction-box">
        <h2>Instructions</h2>
        <div className="textbox">
          <p>1. Click on "Select model" to upload your STL, NIFTI, or DICOM file or choose model.</p>
          <p>2. The 3D model will be displayed in multiple views.</p>
          <p>3. Make sure the file is in a supported format.</p>
        </div>
      </div>
    </div>
  );
}

export default UploadPage;