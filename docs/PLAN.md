# GitHub Scout - Plan

## What This App Does

A website to search GitHub user profiles by username and display results as cards.

## Design

### Colors

| Element    | Color   |
| ---------- | ------- |
| Background | #0f172a |
| Card       | #1e293b |
| Text       | #ffffff |
| Accent     | #3b82f6 |

### How It Looks

```
┌────────────────────────────────────────────────┐
│            🔍 GitHub Scout                     │
│                                                │
│     [  Enter username...  ]  [Search]          │
│                                                │
│   ┌────────┐  ┌────────┐   ┌────────┐          │
│   │ 📷    │  │ 📷     │   │ 📷     │          │
│   │ Name   │  │ Name   │   │ Name   │          │
│   │ @user  │  │ @user  │   │ @user  │          │
│   │ 1.2k R │  │ 500 R  │   │ 2.1k R │          │
│   │ Bio... │  │ Bio... │   │ Bio... │          │
│   └────────┘  └────────┘   └────────┘          │
│                                                │
└────────────────────────────────────────────────┘
```

## Features

- Search GitHub users by username
- Show multiple results (up to 10 users)
- Display: avatar, name, username, bio, repos, followers, following
- Format numbers (1200 → 1.2k)
- Click card → open GitHub profile in new tab
- Dark theme
- Error message if user not found
- Loading message while searching
- Hover animation on cards

## File Structure

```
src/
├── main.js              → Vue app entry point
├── App.vue              → Main page (title + search)
├── components/
│   ├── SearchBox.vue    → Input, button, results grid
│   └── UserCard.vue     → Single user card display
└── utils/
    └── github.js        → API functions (mail carriers)
```

## Steps Completed

### Step 1: Basic Setup

### step 2: Connect to GitHub API

### Step 3: Create Card Display

### Step 4: Add Error Handling & Validation

### Step 5: Add Loading State

### Step 6: Add Click Interaction

## How We Work

1. I give small code (5-15 lines)
2. I explain what it does in simple words
3. Run `npm run dev`
4. Check in browser
5. Next step
