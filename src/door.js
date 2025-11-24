import "./style2.css";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import gsap from "gsap";

// -----------------------------------------------------
// SCENE + CAMERA + RENDERER
// -----------------------------------------------------
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.set(0, 1.8, 6);

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector("#webgl"),
  antialias: true,
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// -----------------------------------------------------
// LIGHTS
// -----------------------------------------------------
scene.add(new THREE.AmbientLight(0xffffff, 0.9));

const dirLight = new THREE.DirectionalLight(0xffffff, 2);
dirLight.position.set(3, 5, 5);
scene.add(dirLight);

// -----------------------------------------------------
// MODELS
// -----------------------------------------------------
let boy;
let leftDoorPivot, rightDoorPivot;

const loader = new GLTFLoader();

// ---------------- BOY MODEL ----------------
loader.load(
  "/boy/scene.gltf",
  (gltf) => {
    
    boy = gltf.scene;
    boy.scale.set(0.8, 0.8, 0.8);
    boy.position.set(0, 0, 3);
      boy.rotation.y = Math.PI;
    scene.add(boy);
  },
  undefined,
  (err) => console.error("BOY ERROR", err)
);



// ---------------- GATE MODEL ----------------
loader.load(
  "/gate_01/scene.gltf",
  (gltf) => {
    const gate = gltf.scene;

    gate.scale.set(2, 2, 3);
    gate.position.set(0, 2, -0.3);
    scene.add(gate);


    const rightDoor = gate.getObjectByName("RightPart");
    const leftDoor = gate.getObjectByName("LeftPart");

    const rightPivot = gate.getObjectByName("Pivot");
    const leftPivot = gate.getObjectByName("Pivot_1");

    if (!(rightDoor && leftDoor && rightPivot && leftPivot)) {
      console.warn("Door parts or pivots missing!");
      return;
    }

    rightPivot.add(rightDoor);
    leftPivot.add(leftDoor);

    rightDoor.position.set(0, 0, 0);
    leftDoor.position.set(0, 0, 0);

    leftPivot.position.x += 0.7; 
    rightPivot.position.x -= 0.7;  

    leftPivot.position.z += 0.1;
    rightPivot.position.z += 0.1;

    leftDoorPivot = leftPivot;
    rightDoorPivot = rightPivot;
  },
  undefined,
  (err) => console.error("GATE ERROR", err)
);

const glow = new THREE.PointLight(0x00ffff, 5, 10);
glow.position.set(0, 1.5, -1);
glow.intensity = 0;
scene.add(glow);

const tl = gsap.timeline({ paused: true });

function startAnimation() {

  tl.to(boy.position, {
    z: 0.2,
    duration: 3,
    ease: "power2.inOut",
  });

  tl.to(
    leftDoorPivot.rotation,
    {
      y: -Math.PI / 2,
      duration: 2,
      ease: "power2.out",
    },
    "-=1"
  );

  tl.to(
    rightDoorPivot.rotation,
    {
      y: Math.PI / 2,
      duration: 2,
      ease: "power2.out",
    },
    "<"
  );

  tl.to(glow, {
    intensity: 8,
    duration: 1.5,
  });

  tl.to(glow, {
    intensity: 4,
    duration: 1,
    repeat: -1,
    yoyo: true,
  });

  tl.play();
}

const wait = setInterval(() => {
  if (boy && leftDoorPivot && rightDoorPivot) {
    clearInterval(wait);
    startAnimation();
  }
}, 100);

function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
