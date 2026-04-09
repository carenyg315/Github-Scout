<script setup>
// ============================================
// FILE: App.vue - The Main Page
// ============================================
// This is the main page that holds everything together
// It shows: Title + SearchBox
// ============================================

// Import SearchBox component so we can use it here
import SearchBox from "./components/SearchBox.vue";
</script>

<template>
  <!-- ====== MAIN PAGE CONTAINER ====== -->
  <div class="app">
    <!-- ====== STEP 1: Title ====== -->
    <h1>🔍 GitHub Scout</h1>

    <!-- ====== STEP 1: Search Box Component ====== -->
    <!-- SearchBox handles: input, button, and results -->
    <SearchBox />
  </div>
</template>

<style>
/* ====== Reset Default Browser Styles ====== */
/* Remove margins and padding that browsers add by default */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box; /* Makes width/height include padding */
}

/* ====== Main Page Styling ====== */
.app {
  background-color: #0f172a; /* Dark blue background */
  color: #ffffff; /* White text */
  min-height: 100vh; /* Full screen height */
  display: flex;
  flex-direction: column;
  align-items: center; /* Center everything */
  padding-top: 80px; /* Space at top */
}

/* ====== Title Styling ====== */
h1 {
  margin-bottom: 30px;
}
</style>

<style>
/* Reset browser's default spacing */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Dark theme colors for the whole page */
.app {
  background-color: #0f172a;
  color: #ffffff;
  min-height: 100vh;
  padding: 20px;
}
</style>
