import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.z = 2;
let fading = false;

window.addEventListener('click', (event) => {
  if (fading) return;

  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObject(cube);

  if (intersects.length > 0) {
    fading = true;

    let opacity = 1;

    const fadeOut = setInterval(() => {
      opacity -= 0.05;

      cube.material.forEach(mat => mat.opacity = opacity);

      if (opacity <= 0) {
        clearInterval(fadeOut);

        cube.visible = false;

        // Show full screen message
        document.getElementById('fullMessage').classList.add('show');
      }
    }, 50);
  }
});

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
const controls = new OrbitControls(camera, renderer.domElement);
const geometry = new THREE.BoxGeometry(1, 1, 1);
const loader = new THREE.TextureLoader();

const materials = [
  new THREE.MeshStandardMaterial({ map: loader.load('/images/img4.png'), transparent: true, opacity:1}),
  new THREE.MeshStandardMaterial({ map: loader.load('/images/img2.png'),transparent: true, opacity:1 }),
  new THREE.MeshStandardMaterial({ map: loader.load('/images/img3.png'),transparent: true, opacity:1 }),
  new THREE.MeshStandardMaterial({ map: loader.load('/images/img(1).jpeg'),transparent: true, opacity:1 }),
  new THREE.MeshStandardMaterial({ map: loader.load('/images/img5.png'),transparent: true, opacity:1 }),
  new THREE.MeshStandardMaterial({ map: loader.load('/images/img6.jpg'),transparent: true, opacity:1 }),
];

const cube = new THREE.Mesh(geometry, materials);
scene.add(cube);
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(3, 3, 5);
scene.add(light);

const ambient = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambient);

function animate() {
  requestAnimationFrame(animate);
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;
  controls.update();
  renderer.render(scene, camera);
}

animate();
setTimeout(() => {
  document.getElementById('eidBanner').classList.add('show');
}, 1000);