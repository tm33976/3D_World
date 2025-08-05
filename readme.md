# 🌐 3D World - Interactive GLTF Model Viewer

An interactive and visually immersive 3D environment powered by **Three.js**. This project showcases a GLTF model with postprocessing effects, HDRI lighting, and smooth user interactivity using GSAP.

---

## 🚀 Live Demo

▶️▶️ - https://threejs-project-six.vercel.app/

---

## ✨ Features

- 🌌 **HDRI Environment Lighting** via RGBELoader (PolyHaven HDR)
- 🎮 **Mouse Interaction** to rotate the 3D model smoothly
- 🧠 **Postprocessing Effects**: RGBShift for a subtle glitch effect
- 🎨 **Realistic Tone Mapping** with sRGBEncoding & ACES Filmic
- 💫 **Animated Rotation** using GSAP
- ⚡ Optimized with `PMREMGenerator` for environment lighting

---

## 📦 Technologies Used

- [Three.js](https://threejs.org/)
- [GLTFLoader](https://threejs.org/docs/#examples/en/loaders/GLTFLoader)
- [RGBELoader](https://threejs.org/docs/#examples/en/loaders/RGBELoader)
- [EffectComposer](https://threejs.org/docs/#examples/en/postprocessing/EffectComposer)
- [RGBShiftShader](https://threejs.org/examples/?q=rgb#webgl_postprocessing_rgbshift)
- [GSAP](https://gsap.com/)

---

## 🖥️ Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/tm33976/3D_World.git
cd 3D_World
```

### 2. Install dependencies

Make sure Node.js is installed. Then:

```bash
npm install
```

If using Vite:

```bash
npm install -D vite
npx vite
```

Or use any live server to open `index.html`.

---

## 📁 Project Structure

```
3D_World/
├── index.html
├── style.css
├── main.js
├── DamagedHelmet.gltf
└── README.md
```

---

## 🎮 Controls

- Move your mouse to rotate the model
- Smooth animated rotation using GSAP

---

## 📃 License

This project is licensed under the [MIT License](LICENSE).  
Assets used (HDRI & GLTF) are from PolyHaven and Khronos respectively.

---

## 🙋‍♂️ Author

**Tushar Mishra**  
🔗 [GitHub](https://github.com/tm33976)

---


