import "./style.css"
import * as THREE from "three"

import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";

// Postprocessing imports
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { RGBShiftShader } from "three/examples/jsm/shaders/RGBShiftShader.js";
import gsap from "gsap"


const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.z = 3.5;

// Renderer
const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector("#canvas"),
  antialias: true,
  alpha:true
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping =  THREE.ACESFilmicToneMapping;
renderer.outputEncoding = THREE.sRGBEncoding

const pmremGenerator = new THREE.PMREMGenerator(renderer);
pmremGenerator.compileEquirectangularShader();



// Add some light for the GLTF model
const ambientLight = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambientLight);

// Model
let model;

// Load HDRI environment map
new RGBELoader()
  .load('https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/pond_bridge_night_1k.hdr', function (texture) {
    const envMap = pmremGenerator.fromEquirectangular(texture).texture;
    scene.environment = envMap;
    // scene.background = envMap;
    texture.dispose();
    pmremGenerator.dispose();
  });

// Load GLTF model
const loader = new GLTFLoader();
loader.load(
  "./DamagedHelmet.gltf",
  (gltf) => {
    // Center the model if needed
    model = gltf.scene
    gltf.scene.position.set(0, 0, 0);
    scene.add(model);
  },
  undefined,
  (error) => {
    console.error("An error happened while loading the GLTF model:", error);
  }
);

// --- Postprocessing Setup ---
const composer = new EffectComposer(renderer);
const renderPass = new RenderPass(scene, camera);
composer.addPass(renderPass);

const rgbShiftPass = new ShaderPass(RGBShiftShader);
rgbShiftPass.uniforms['amount'].value = 0.0030; // Subtle shift, adjust as desired
composer.addPass(rgbShiftPass);

// Handle resizing
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
});

window.addEventListener('mousemove',(e)=>{
   if(model){
        const rotationX = (e.clientX / window.innerWidth - 0.5) * (Math.PI * 0.3);
        const rotationY = (e.clientY / window.innerHeight - 0.5) * (Math.PI * 0.3);
        gsap.to(model.rotation, { 
          y: rotationX, 
          x: rotationY, 
          duration: 0.7, 
          ease: "power2.out" 
        });
   } 

})

// Animation loop
function animate() {
  composer.render();
  requestAnimationFrame(animate);
}
animate();
