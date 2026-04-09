<script setup>
// ============================================
// FILE: UserCard.vue - The User Profile Card
// ============================================
// This component displays one GitHub user as a card
// It shows: avatar, name, bio, and stats
// Clicking the card opens their GitHub profile
// ============================================

// Import the number formatter from github.js
import { formatNumber } from "../utils/github";

// ============================================
// Receive user data from parent component
// ============================================
// defineProps tells Vue: "I'll receive a 'user' object"
// The user object contains all GitHub data we need
defineProps({
  user: {
    type: Object,
    required: true,
  },
});

// ============================================
// STEP 6: Function to open GitHub profile
// ============================================
// When card is clicked, this runs
function openProfile(url) {
  // window.open() opens a new browser tab
  // '_blank' means "open in new tab"
  window.open(url, "_blank");
}
</script>

<template>
  <!-- ====== CARD CONTAINER ====== -->
  <!-- @click means: run openProfile when clicked -->
  <!-- :hover effects make it feel interactive -->
  <div class="user-card" @click="openProfile(user.html_url)">
    <!-- ====== TOP: Avatar & Name ====== -->
    <div class="card-header">
      <!-- Profile picture from GitHub -->
      <img :src="user.avatar_url" :alt="user.login" class="avatar" />

      <!-- Name and @username -->
      <div class="user-info">
        <h3 class="name">{{ user.name || user.login }}</h3>
        <p class="username">@{{ user.login }}</p>
      </div>
    </div>

    <!-- ====== MIDDLE: Bio ====== -->
    <!-- Show user's bio, or "No bio" if empty -->
    <p class="bio">{{ user.bio || "No bio available" }}</p>

    <!-- ====== BOTTOM: Stats ====== -->
    <!-- Format numbers: 1200 -> 1.2k -->
    <div class="stats">
      <span>📦 {{ formatNumber(user.public_repos) }} Repos</span>
      <span>👥 {{ formatNumber(user.followers) }} Followers</span>
      <span>👥 {{ formatNumber(user.following) }} Following</span>
    </div>
  </div>
</template>

<style scoped>
/* ====== Card Box ====== */
/* The card itself - dark background with rounded corners */
.user-card {
  background-color: #1e293b;
  border-radius: 16px;
  padding: 20px;
  cursor: pointer; /* Shows hand cursor when hovering */

  /* ====== STEP 6: Hover Animation ====== */
  /* transition makes the movement smooth (0.2 seconds) */
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

/* When mouse is over the card */
.user-card:hover {
  /* Move card up 4 pixels */
  transform: translateY(-4px);
  /* Add shadow to make it look "lifted" */
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

/* ====== Header: Avatar + Name ====== */
.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

/* Round profile picture */
.avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
}

/* Name styling */
.name {
  font-size: 16px;
  margin: 0;
  font-weight: bold;
}

/* @username styling - gray color */
.username {
  color: #94a3b8;
  margin: 2px 0 0 0;
  font-size: 14px;
}

/* ====== Bio Text ====== */
/* Limit bio to 2 lines max */
.bio {
  color: #cbd5e1;
  margin-bottom: 12px;
  font-size: 14px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* ====== Stats Row ====== */
.stats {
  display: flex;
  gap: 10px;
  font-size: 12px;
  color: #94a3b8;
  flex-wrap: wrap; /* Wrap to next line if too long */
}
</style>
