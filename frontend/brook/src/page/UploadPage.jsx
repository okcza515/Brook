import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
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
  const { application } = useApplication();
  const { phaseId, patientId } = useParams()
  const fileInputRef = useRef(null);
  const [activeProcess, setActiveProcess] = useState("Pre-processing");
  const [isUpload, setIsUpload] = useState(false);
  const [modelList, setModelList] = useState([]);
  const [patient, setPatient] = useState({});
  const cameraRefs = useRef([]);  // Store references to cameras
  const dialogRef = useRef(null);

  useEffect(() => {
    const fetchModelData = async () => {
      try {
        const response = await application.phaseModelHandler.fetchModel(phaseId);
        if (response)
          setModelList(response.data);
      } catch (error) {
        console.error(error);
      }
    };
    const fetchPatientData = async () => {
      try {
        const response = await application.phaseModelHandler.getPatientInfo(patientId);
        if (response)
          setPatient(response.data[0]);
      } catch (error) {
        console.error(error);
      }
    }
    fetchModelData();
    fetchPatientData();
  }, []);

  const calculateAge = (DOB) => {
    const birthYear = new Date(DOB).getFullYear();
    const currentYear = new Date().getFullYear();
    return currentYear - birthYear;
  };

  const handleSelect = async (modelId) => {
    const fileBlob = await application.phaseModelHandler.getModel(phaseId, modelId);
    const fileUrl = URL.createObjectURL(fileBlob);
    loadSTLFile(fileUrl, "DOWNLOAD");
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const extension = file.name.split('.').pop().toLowerCase();
      if (extension === 'stl') {
        loadSTLFile(file, "UPLOAD");
      } else if (extension === 'nii') {
        loadNIFTIFile(file);
      } else if (extension === 'dicom' || extension === 'dcm') {
        loadDICOMFile(file);
      } else {
        console.error('Unsupported file format');
        return false
      }
      await application.phaseModelHandler.uploadModel(phaseId, file);
    }
  };

  const flipCamera = (index) => {
    const camera = cameraRefs.current[index];

    if (!camera) {
      console.error('Camera not found in container');
      return;
    }

    switch (index) {
      case 0:
        camera.position.x = -camera.position.x;
        break;
      case 1:
        camera.position.y = -camera.position.y;
        break;
      case 2:
        camera.position.z = -camera.position.z;
        break;
      default:
        console.error('Invalid index for camera flip');
        return;
    }

    camera.lookAt(new THREE.Vector3(0, 0, 0));
  };

  const loadSTLFile = (file, method) => {
    if (method === "UPLOAD") {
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
        for (let i = 0; i < container.length; i++) {
          const mesh = new THREE.Mesh(geometry, material);
          const scene = new THREE.Scene();
          scene.background = new THREE.Color(0xecfffa);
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
    }
    else if (method === "DOWNLOAD") {
      const loader = new STLLoader();
      loader.load(
        file, // Assuming `file` is a URL
        (geometry) => {
          geometry.center(); // Center the geometry for proper rotation
          geometry.computeBoundingBox();
          const boundingBox = geometry.boundingBox;
          const yOffset = boundingBox.min.y;
          const material = new THREE.MeshMatcapMaterial();

          const container = document.getElementsByClassName("stl-render");
          for (let i = 0; i < container.length; i++) {
            const mesh = new THREE.Mesh(geometry, material);
            const scene = new THREE.Scene();
            scene.background = new THREE.Color(0xecfffa);
            const camera = new THREE.PerspectiveCamera(75, 4 / 3, 0.1, 1000);
            const renderer = new THREE.WebGLRenderer();
            renderer.setSize(container[i].offsetWidth, container[i].offsetHeight);

            // Appending rendered to each container
            container[i].innerHTML = ""; // Clear previous render
            container[i].appendChild(renderer.domElement);
            mesh.rotation.x = (-90 * Math.PI) / 180;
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
        },
        undefined, // Optional onProgress callback
        (error) => {
          console.error("Error loading STL file:", error);
        }
      );
      setIsUpload(true)
    }
    dialogRef.current.click()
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
          {/* {[0, 1, 2].map((index) => (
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
          ))} */}
          <div className={`${isUpload ? "stl-render" : ""}`} id="stl-render" />
          <div className={`${isUpload ? "stl-render" : ""}`} id="stl-render" />
          <div className={`${isUpload ? "stl-render" : ""}`} id="stl-render" />
          <div className={`${isUpload ? "stl-render" : ""}`} id="stl-render" />
        </div>
        <div className="info-box">
          <div className="button-container">
            <Dialog>
              <DialogTrigger asChild>
                <Button ref={dialogRef}>Select model</Button>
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
                    {modelList.map((item, index) => {
                      const modelName = item.model.split("/").pop();
                      return (
                        <TableRow key={index}>
                          <TableCell>{index + 1}</TableCell>
                          <TableCell>{modelName}</TableCell>
                          <TableCell>
                            <Button onClick={() => { handleSelect(item.id) }}>Select</Button>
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
            {patient ? (
              <>
                <p>Name: {patient.firstname} {patient.lastname}</p>
                <p>Age: {calculateAge(patient.dateOfBirth)}</p>
                <p>ID: {patient.hn}</p>
              </>
            ) : (
              <>
                <p>Name: xxxxxx</p>
                <p>Age: xxxxxx</p>
                <p>ID: xxxxxx</p>
              </>
            )
            }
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