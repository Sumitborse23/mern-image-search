# MERN Image Search Project

This project is an image search application built with the MERN stack (MongoDB, Express, React, Node.js), featuring OAuth authentication and integration with the Unsplash API.

## Features
* User login/signup using Google OAuth
* Search for images using the Unsplash API
* View "Top Searches" banner (based on all user searches)
* View personal search history
* Multi-select images (and perform a "mock" action, like download or save)

---

## 🚀 Setup and Installation

To run this project locally, you'll need to run the client and server separately.

### 1. Server Setup (Backend)

```bash
# 1. Clone the repository
git clone <your-repo-url>

# 2. Navigate to the server directory
cd <project-folder>/server

# 3. Install dependencies
npm install
```
**Create Environment File:**
Create a file named `.env` in the `/server` directory and add the following variables.

```.env
# .env.example
MONGO_URI=your_mongodb_connection_string
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
UNSPLASH_ACCESS_KEY=your_unsplash_access_key
JWT_SECRET=a_very_strong_secret_key_for_sessions
```

```bash
# 4. Run the server
npm start
```

### 2. Client Setup (Frontend)

```bash
# 1. Navigate to the client directory (from the root)
cd <project-folder>/client

# 2. Install dependencies
npm install
```
**Create Environment File (if needed):**
If your React app uses environment variables (like your Google Client ID on the frontend), create a `.env` file in the `/client` directory.
```.env
# .env.example
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id_for_frontend
REACT_APP_API_URL=http://localhost:5000 
```

```bash
# 3. Run the client
npm start
```
The app will be running at `http://localhost:3000`.

---

## 📁 Folder Structure

```
.
├── /client           # React Frontend
│   ├── /public
│   └── /src
│       ├── /components
│       ├── /pages
│       ├── App.js
│       └── index.js
│
└── /server           # Node.js + Express Backend
    ├── /config       # Database & auth configuration
    ├── /controllers  # Logic for routes
    ├── /models       # Mongoose schemas
    ├── /routes       # API routes
    └── server.js     # Main server file
```

---

## 🛠️ API Endpoints

You can use Postman or cURL to test the backend API.

### Auth
* **GET `/auth/google`**
    * Description: Initiates the Google OAuth flow.
* **GET `/auth/google/callback`**
    * Description: Callback URL for Google to redirect to.

### Search
* **GET `/api/search?query=dogs`**
    * Description: Searches the Unsplash API for images. Requires user to be authenticated.
* **GET `/api/search/top`**
    * Description: Gets a list of the most popular search terms.
* **GET `/api/search/history`**
* Description: Gets the authenticated user's personal search history.

**cURL Example (Search):**
*(Note: You must first get a valid auth token/cookie from logging in)*
```bash
curl -X GET "http://localhost:5000/api/search?query=nature" \
-H "Authorization: Bearer YOUR_JWT_TOKEN"
```

*(**Optional:** If you have a Postman collection, export it as `Project.postman_collection.json`, add it to the repo, and link it here.)*

---

## 📸 Visuals

Here are screenshots of the application's key features.

### 1. OAuth Login
![OAuth Login Screen](./screenshots/login.png)

### 2. Top Searches & Search Bar
![Main Dashboard](./screenshots/dashboard.png)
