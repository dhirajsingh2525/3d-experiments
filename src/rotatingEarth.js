import './style.css';
import * as THREE from "three";

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.z = 6;

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector("#canvas"),
  antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(devicePixelRatio);

const light = new THREE.PointLight(0xffffff, 2);
light.position.set(5, 5, 5);
scene.add(light);

const ambient = new THREE.AmbientLight(0xffffff, 0.2);
scene.add(ambient);

const textureLoader = new THREE.TextureLoader();
const planetTexture = textureLoader.load("https://threejs.org/examples/textures/earth_atmos_2048.jpg");

const geometry = new THREE.SphereGeometry(1.5, 32, 32);
const material = new THREE.MeshStandardMaterial({
  map: planetTexture
});

const planet = new THREE.Mesh(geometry, material);
scene.add(planet);

function createStars() {
  const starGeometry = new THREE.BufferGeometry();
  const starCount = 2000;
  const starArray = new Float32Array(starCount * 3);

  for (let i = 0; i < starCount * 3; i++) {
    starArray[i] = (Math.random() - 0.5) * 100;
  }

  starGeometry.setAttribute('position', new THREE.BufferAttribute(starArray, 3));

  const starMaterial = new THREE.PointsMaterial({
    size: 0.1,
    color: 0xffffff
  });

  const stars = new THREE.Points(starGeometry, starMaterial);
  scene.add(stars);
}
createStars();

let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove", (event) => {
  mouseX = event.clientX / innerWidth - 0.5;
  mouseY = event.clientY / innerHeight - 0.5;
});

function animate() {
  requestAnimationFrame(animate);

  planet.rotation.y += 0.003;

  planet.rotation.x += (mouseY * 0.5 - planet.rotation.x) * 0.05;
  planet.rotation.y += (mouseX * 0.5 - planet.rotation.y) * 0.05;

  camera.position.x += (mouseX * 2 - camera.position.x) * 0.05;
  camera.position.y += (-mouseY * 2 - camera.position.y) * 0.05;

  renderer.render(scene, camera);
}

animate();

window.addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});


