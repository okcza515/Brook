import * as THREE from "three";

export class Main3DRenderer{
    constructor(){
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.renderer = new THREE.WebGLRenderer();
        this.geometry = new THREE.BoxGeometry(1, 1, 1);
        this.material = new THREE.MeshBasicMaterial({color: 0x00ff00});
        this.cube = new THREE.Mesh(this.geometry, this.material);
        this.scene.add(this.cube);
        this.camera.position.z = 5;
    }

    animate() {
        this.cube.rotation.x += 0.01;
        this.cube.rotation.y += 0.01;
        this.renderer.render(this.scene, this.camera);
<<<<<<< HEAD
      }
=======
    }
>>>>>>> de0d93d94d0e8ac47470bc6bc4217d7ec583fdac

    setRenderer(width, height) {
        this.renderer.setSize(width, height);
        this.renderer.setAnimationLoop(this.animate.bind(this));
    }
}