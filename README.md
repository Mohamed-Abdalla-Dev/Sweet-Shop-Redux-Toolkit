# Sweet Shop (Redux Toolkit)

A responsive and modern state management application built with **React** and **Redux Toolkit** to simulate a shop inventory (Cakes & Ice Creams) with robust real-time controls.

## Features
* **Cake & Ice Cream Inventory:** Separate slices to track and manage item numbers independently.
* **Stock Safety Guards:** Strict logic to prevent numbers from going into negative values.
* **Smart UI Feedback:** Dynamic "Out of Stock" button disabling and color indicators when inventory hits zero.
* **Fully Responsive UI:** Scalable card layout that fits perfectly on smartphones, tablets, and desktops.

## 🛠️ Tech Stack
* React (Vite)
* Redux Toolkit (State Management)
* React Redux (Hooks: useSelector, useDispatch)
* Vanilla CSS (Media Queries & Modern Flexbox)


## 📂 Project Structure

```text

REDUX-TOOLKIT
├── 📁 node_modules
├── 📁 src
│   ├── 📁 app
│   │   └── 📄 store.js          ← Global central store that combines all reducers
│   ├── 📁 components
│   │   ├── 📄 CakeView.jsx      ← UI component to read and order cakes using Redux hooks
│   │   └── 📄 IceCreamView.jsx  ← UI component to read and order ice creams using Redux hooks
│   ├── 📁 features
│   │   ├── 📁 cake
│   │   │   └── 📄 cakeSlice.js      ← Cake logic slice defining actions (ordered/restocked)
│   │   └── 📁 iceCream
│   │   │   └── 📄 iceCreamSlice.js  ← Ice cream logic slice defining actions (ordered/restocked)
│   ├── 📄 App.css
│   ├── 📄 App.jsx               ← Main layout containing both Cake and IceCream views
│   ├── 📄 index.css             ← Responsive and modern responsive grid-styling for the application
│   └── 📄 main.jsx              ← Application entry point wrapping React with Redux Provider
├── 📄 .gitignore                
├── 📄 .oxlintrc.json            ← Rust-powered ultra-fast code linter configuration
├── 📄 index.html                
└── 📄 README.md   

```

## 🚀 Live Demo & Preview

🔗 https://sweet-shop-redux-toolkit.vercel.app


