# GitHub Scout

GitHub Scout - Learning Notes

Introduction


GitHub Scout is a simple web application that allows users to search for GitHub profiles by entering a username. After a user inputs a username, the application fetches data from the GitHub API and displays the results in a clean card layout. Each card shows important information such as the user’s profile picture, username, and other details, and it can be clicked to open the full GitHub profile in a new tab.

This project was created as both a learning exercise and a practical implementation to understand how modern web development works, especially using Vue.js. Through this project, I learned how to build a user interface using components, connect the application to an external API, and manage different states such as loading, error handling, and displaying results.

This web application was also developed with the help of Artificial Intelligence (AI). I used AI as a learning assistant to help me understand difficult concepts by asking questions and receiving explanations, often with simple analogies. This approach helped me connect abstract programming concepts with real-life examples, making the learning process easier and more effective.

The main goal of this project is not only to build a working application, but also to demonstrate my understanding of how the system works. By combining coding practice with AI-assisted learning, I was able to explore both the technical and conceptual aspects of web development.

## Notes

### Step 1: Basic Setup

In the first step, I focused on setting up the basic structure of the Vue project. I learned how a Vue application is connected to the HTML file through the id="app" element in index.html. This element acts as the container where the entire application is displayed. I also learned that main.js is responsible for starting the Vue app and connecting it to the App.vue file, which contains the main content of the website.

Questions I Asked the AI

I asked several questions to better understand this step, such as what id="app" means, how type="module" works, how main.js connects to App.vue, how to create a component like SearchBox, and how CSS properties like display: flex and flex work.

What I Learned

I understood that the Vue project structure is like building a house. The index.html file is like an empty house, the main.js file is like the architect that brings the system to life, and App.vue is the content inside the house.
I also learned how components work in Vue. A component such as SearchBox.vue is created separately and then imported into App.vue. Importing a component means telling the application that we want to use it, while using it inside the template means displaying it on the screen.
In addition, I learned how CSS Flexbox works. By using display: flex, elements like the input field and button can be arranged in a horizontal line. The gap property adds space between elements, while flex: 1 allows the input to take up the remaining space. This helps create a clean and balanced layout.

### Step 2: Connect to GitHub API

In this step, I learned how to connect my application to the GitHub API to fetch user data based on the username entered by the user.

Questions I Asked the AI

I asked how to fetch data from the GitHub API, how the fetch() function works, and how to store the API result in my code.

What I Learned

I learned that the fetch() function is used to send a request to a server and get data in return. This process can be explained using a simple analogy. The user is like a customer ordering food, fetch() is like the waiter, the GitHub API is the kitchen, and the data is the food that is delivered back to the user.
The function is written using async and await, which allows the program to wait for the data before continuing. After receiving the response, the data is checked using response.ok to see whether the request was successful or not. If the request fails, an error is thrown.
If the request is successful, the response is converted into JSON format using response.json(). This data is then stored and used in the application. This step also helped me understand how to test API connections and handle both success and error cases.

### Step 3: Create Card Display

In this step, I learned how to display the GitHub user data in a card layout and improve the user interface.

Questions I Asked the AI

I asked how to display data in a card component, how to pass data between components using props, how ref() and v-if work, how to create hover effects in CSS, and how to make a card clickable.

What I Learned

I learned how data flows between components using props. The parent component sends data to the child component, and the child component displays it. This helps keep the code organized and easy to manage.
I also learned how to use CSS Grid to display multiple cards in a structured layout. Grid allows elements to be arranged in rows and columns, similar to books placed neatly on a shelf.
Additionally, I learned how hover effects work. When the mouse is placed over a card, the card slightly moves upward and a shadow appears. This is done using CSS properties like :hover, transform, and box-shadow. This makes the interface more interactive and visually appealing.
Finally, I learned how to make a card clickable. By using the @click event, I can trigger a function that opens the user's GitHub profile in a new tab using window.open(). This creates a direct connection between the UI and real data.

### Step 4: Add Error Handling & Validation

In this step, I learned how to handle errors and improve user feedback when no data is found.

Questions I Asked the AI

I asked why the error message was not showing, how the GitHub API handles missing users, what the difference is between an error and an empty result, and how to properly display error messages in Vue.

What I Learned

I learned that not all failed requests return errors. In some cases, the GitHub API returns an empty result instead of an error. This means that the catch block is not always triggered.
To handle this, I added a condition to check if the returned data is empty. If no users are found, I manually display an error message such as “No users found”. This ensures that the user receives clear feedback.
I also learned how to use conditional rendering with v-if and v-else-if to display different states such as loading, results, and errors. This improves the overall user experience and makes the application more reliable.

### Step 5: Add Loading State

In this step, I added a loading indicator to show users that data is being processed.

Questions I Asked the AI

I asked how to show a loading message, what isLoading means, and why loading should be set before and after the API call.

What I Learned

I learned that a loading state is important to improve user experience. It informs the user that the system is working and prevents confusion.
The isLoading variable is set to true before the API call starts and set back to false after the process is finished. This ensures that the loading message appears only while data is being fetched.
I also learned how to use v-if to conditionally display the loading message. When isLoading is true, the message “Searching…” is shown, and when it becomes false, the results or error message is displayed instead.

### Step 6: Add Click Interaction

In this step, I learned how to make the user cards interactive.

Questions I Asked the AI

I asked how to handle click events in Vue, what @click does, and how to open a link in a new tab.

What I Learned

I learned that the @click directive allows a component to respond when a user clicks on it. When a card is clicked, a function is triggered to open the user's GitHub profile.
The function uses window.open() with the \_blank parameter to open the link in a new tab. This is useful because it allows users to view the profile without leaving the application.
This step helped me understand how to connect user interactions with real data from the API.

### Conclusion

From this project, I learned how to build a Vue application step by step, from setting up the project to connecting it with an API and handling user interactions. I also learned the importance of managing states such as loading and error handling to improve the user experience.

Most importantly, I realized that using analogies and asking the right questions to AI can make complex concepts much easier to understand.

## How to Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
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

## Tech Stack

- Vue 3
- Vite
- GitHub API
