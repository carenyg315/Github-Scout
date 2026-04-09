// ============================================
// FILE: main.js - Vue Application Entry Point
// ============================================
// This is where Vue app starts
// Think of it as the "ON" button for our app
// ============================================

// Import Vue's createApp function
// createApp is like a factory that makes Vue apps
import { createApp } from "vue";

// Import our main App component
import App from "./App.vue";

// ============================================
// START THE APP
// ============================================
// 1. createApp(App) - Create a Vue app using App.vue
// 2. .mount('#app') - Put the app inside the div with id="app"
createApp(App).mount("#app");

// ============================================
// FLOW:
// index.html has: <div id="app"></div>
//                ↓
// main.js creates Vue app and mounts it to #app
//                ↓
// App.vue content appears on screen
// ============================================
