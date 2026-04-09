// ============================================
// FILE: github.js - The "Mail Carrier" File
// ============================================
// This file contains functions that:
// 1. Go to GitHub to search for users
// 2. Get full details of a specific user
// 3. Format large numbers (1000 -> 1k)
// ============================================

// ----------------------------------------
// STEP 2: Function to SEARCH multiple users
// ----------------------------------------
// This sends a "mail carrier" to GitHub's search API
// Returns a list of matching users (max 10)
export async function searchGitHubUsers(query) {
  // Build the URL: api.github.com/search/users?q={query}&per_page=10
  const response = await fetch(
    `https://api.github.com/search/users?q=${query}&per_page=10`,
  );

  // Check if GitHub found anything
  if (!response.ok) {
    throw new Error("Search failed");
  }

  // Convert GitHub's response to JavaScript object
  const data = await response.json();

  // Return the list of users (data.items contains matches)
  return data.items;
}

// ----------------------------------------
// STEP 2: Function to GET one user's details
// ----------------------------------------
// After we find users, we need their full info
// This function gets: name, bio, followers, repos, etc.
export async function getGitHubUser(username) {
  // URL: api.github.com/users/{username}
  const response = await fetch(`https://api.github.com/users/${username}`);

  // If user not found (404), throw error
  if (!response.ok) {
    throw new Error("User not found");
  }

  // Convert to JavaScript object
  const data = await response.json();
  return data;
}

// ----------------------------------------
// Helper: Format big numbers
// ----------------------------------------
// Example: 1200 -> 1.2k, 1500000 -> 1.5M
export function formatNumber(num) {
  if (num >= 1000000) {
    // For millions: divide by 1,000,000 and add "M"
    return (num / 1000000).toFixed(1) + "M";
  }
  if (num >= 1000) {
    // For thousands: divide by 1,000 and add "k"
    return (num / 1000).toFixed(1) + "k";
  }
  // For small numbers, just return as is
  return num.toString();
}
