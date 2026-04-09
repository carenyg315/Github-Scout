<script setup>
// ============================================
// FILE: SearchBox.vue - Search Input & Results
// ============================================
// This file handles:
// 1. Input box for typing username
// 2. Search button to trigger search
// 3. Loading/Error/Results display
// ============================================

// Import Vue's ref to create "boxes" that hold data
import { ref } from "vue";

// Import the mail carrier functions from github.js
import { searchGitHubUsers, getGitHubUser } from "../utils/github";

// Import UserCard component to show results
import UserCard from "./UserCard.vue";

// ============================================
// STEP 2: Create "boxes" to store data
// ============================================
// These boxes automatically update the screen
// when their values change

// Box to track if we're currently searching
const isLoading = ref(false);

// Box to store error messages (if something goes wrong)
const error = ref(null);

// Box to store the list of user cards to display
const userCards = ref([]);

// ============================================
// STEP 2: The Search Function
// ============================================
// This runs when user clicks the Search button
// It coordinates the whole search process
async function handleSearch() {
  // Get what user typed in the input box
  const input = document.querySelector(".search-input");
  const query = input.value.trim();

  // Don't search if input is empty
  if (!query) return;

  // Turn ON the "loading" switch (shows "Searching...")
  isLoading.value = true;
  error.value = null;
  userCards.value = []; // Clear previous results

  try {
    // STEP 2: Send mail carrier to search for users
    const users = await searchGitHubUsers(query);

    // STEP 4: Check if no users found
    if (users.length === 0) {
      // No results = treat as error
      error.value = "No users found";
      return;
    }

    // STEP 3: For each user found, get full details
    // Promise.all lets us get all users at the same time
    const cards = await Promise.all(
      users.map((user) => getGitHubUser(user.login)),
    );

    // Store the results in our box
    userCards.value = cards;
  } catch (err) {
    // If something went wrong, store the error message
    error.value = err.message;
  } finally {
    // STEP 5: ALWAYS turn OFF loading when done
    isLoading.value = false;
  }
}
</script>

<template>
  <div class="search-container">
    <!-- ====== STEP 1: Search Box ====== -->
    <div class="search-box">
      <!-- Input field: user types username here -->
      <input
        type="text"
        placeholder="Enter username..."
        class="search-input"
        @keyup.enter="handleSearch"
      />

      <!-- Search button: triggers handleSearch when clicked -->
      <button class="search-button" @click="handleSearch">Search</button>
    </div>

    <!-- ====== STEP 5: Status Messages ====== -->
    <!-- Show this while waiting for data -->
    <p v-if="isLoading" class="message">🔍 Searching...</p>

    <!-- Show this if something went wrong -->
    <p v-else-if="error" class="message error">{{ error }}</p>

    <!-- ====== STEP 3: Show Results ====== -->
    <!-- Show all user cards in a grid when data is ready -->
    <div v-else-if="userCards.length > 0" class="cards-grid">
      <!-- For each user in the list, create a UserCard -->
      <UserCard v-for="user in userCards" :key="user.id" :user="user" />
    </div>
  </div>
</template>

<style scoped>
/* Container for search and results */
.search-container {
  width: 100%;
  max-width: 920px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* Input and button side by side */
.search-box {
  display: flex;
  gap: 10px;
  width: 100%;
}

/* Text input styling - rounded like Google */
.search-input {
  padding: 14px 20px;
  font-size: 16px;
  border: none;
  border-radius: 24px;
  background-color: #1e293b;
  color: #ffffff;
  flex: 1; /* Take remaining space */
  outline: none; /* Remove blue outline when clicked */
}

/* Placeholder text color */
.search-input::placeholder {
  color: #94a3b8;
}

/* Search button styling */
.search-button {
  padding: 14px 28px;
  font-size: 16px;
  border: none;
  border-radius: 24px;
  background-color: #3b82f6;
  color: #ffffff;
  cursor: pointer; /* Show pointer cursor */
}

/* Button turns darker blue when hovered */
.search-button:hover {
  background-color: #2563eb;
}

/* Loading/Error message text */
.message {
  margin-top: 20px;
  font-size: 18px;
}

/* Error message in red */
.message.error {
  color: #ef4444;
}

/* ====== STEP 3: Cards Grid Layout ====== */
/* Display cards in 3 columns */
.cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-top: 30px;
  width: 100%;
}
</style>
