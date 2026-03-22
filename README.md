# Blog Application - FastAPI + React

A full-stack blog application where you can create, read, edit, and delete blog posts.

## What is this project?

This is a simple blog app built with:

- **Backend (Server):** FastAPI (Python) - handles data and API
- **Frontend (UI):** React (JavaScript) - what users see in the browser
- **Database:** SQLite - stores all the blog posts in a single file (`blog.db`)

## Project Structure

```
fastapireact/
├── backend/                  ← Server-side code (Python)
│   ├── main.py               ← API routes (endpoints)
│   ├── database.py            ← Database connection setup
│   ├── models.py              ← Database table definition (Post)
│   ├── schemas.py             ← Data validation rules
│   └── blog.db                ← SQLite database file (auto-created)
│
├── frontend/                 ← Client-side code (React)
│   ├── src/
│   │   ├── api.js             ← Connects frontend to backend API
│   │   ├── App.jsx            ← Main app with page routing
│   │   ├── main.jsx           ← App entry point
│   │   ├── components/
│   │   │   └── Navbar.jsx     ← Navigation bar
│   │   ├── pages/
│   │   │   ├── Home.jsx       ← Homepage - lists all posts
│   │   │   ├── PostDetail.jsx ← View a single post
│   │   │   ├── CreatePost.jsx ← Form to create a new post
│   │   │   └── EditPost.jsx   ← Form to edit a post
│   │   ├── App.css            ← Component styles
│   │   └── index.css          ← Global styles
│   ├── package.json           ← Frontend dependencies
│   └── vite.config.js         ← Vite dev server config
│
└── README.md                 ← You are here!
```

## How to Run the Project

### Step 1: Start the Backend

```bash
cd backend
pip install fastapi uvicorn sqlalchemy
uvicorn main:app --reload
```

Backend runs at: **http://127.0.0.1:8000**
API docs at: **http://127.0.0.1:8000/docs**

### Step 2: Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: **http://localhost:5173**

> Both backend and frontend must be running at the same time for the app to work.

## How the App Works (Data Flow)

```
User clicks a button in the browser
        ↓
React page (e.g., Home.jsx) calls a function from api.js
        ↓
api.js sends an HTTP request to the backend (http://127.0.0.1:8000/api/...)
        ↓
FastAPI (main.py) receives the request and queries the database
        ↓
SQLAlchemy reads/writes data from blog.db
        ↓
Data is sent back as JSON to the frontend
        ↓
React displays it on the page
```

## API Endpoints

These are the URLs the backend provides:

| Method | URL                    | What it does         |
|--------|------------------------|----------------------|
| GET    | `/api/posts`           | Get all blog posts   |
| GET    | `/api/posts/{id}`      | Get one post by ID   |
| POST   | `/api/posts`           | Create a new post    |
| PUT    | `/api/posts/{id}`      | Update a post        |
| DELETE | `/api/posts/{id}`      | Delete a post        |

You can test these at **http://127.0.0.1:8000/docs** (Swagger UI).

## Understanding Each File

### Backend Files

#### `database.py` - Database Connection

Sets up the connection to the SQLite database.

- `DATABASE_URL` - Path to the database file (`blog.db`)
- `engine` - The connection to the database
- `SessionLocal` - Creates sessions (like opening a connection)
- `Base` - Base class that all models inherit from
- `get_db()` - Gives each API request its own database session

#### `models.py` - Database Table

Defines the `Post` table with these columns:

| Column       | Type      | Description                |
|-------------|-----------|----------------------------|
| `id`        | Integer   | Unique ID (auto-generated) |
| `title`     | String    | Post title (required)      |
| `summary`   | String    | Short description          |
| `content`   | Text      | Full post content          |
| `author`    | String    | Author name                |
| `created_at`| DateTime  | When it was created        |
| `updated_at`| DateTime  | When it was last updated   |

#### `schemas.py` - Data Validation

Defines the shape of data going in and out of the API:

- `PostCreate` - What fields are needed to create a post
- `PostUpdate` - What fields can be updated (all optional)
- `PostResponse` - What the API sends back to the frontend

#### `main.py` - API Routes

The main file that ties everything together:

- Creates the FastAPI app
- Sets up CORS (allows frontend to talk to backend)
- Defines all the API routes (GET, POST, PUT, DELETE)

### Frontend Files

#### `api.js` - The Bridge

Connects React to the backend using Axios:

```javascript
getPosts()           → fetches all posts
getPost(id)          → fetches one post
createPost(data)     → creates a new post
updatePost(id, data) → updates a post
deletePost(id)       → deletes a post
```

#### `App.jsx` - Routing

Defines which page to show for each URL:

| URL           | Page Component  | What it shows      |
|---------------|----------------|--------------------|
| `/`           | Home           | All posts          |
| `/post/:id`   | PostDetail     | Single post view   |
| `/create`     | CreatePost     | New post form      |
| `/edit/:id`   | EditPost       | Edit post form     |

#### Pages

- **Home.jsx** - Displays all blog posts as cards. Each card has a "Read more" link.
- **PostDetail.jsx** - Shows the full post with Edit and Delete buttons.
- **CreatePost.jsx** - A form to write and submit a new blog post.
- **EditPost.jsx** - A form pre-filled with existing post data to edit it.

## Key Concepts for Beginners

### What is an API?

An API (Application Programming Interface) is a way for the frontend and backend to communicate. The frontend sends **requests** (like "give me all posts") and the backend sends back **responses** (the actual post data in JSON format).

### What is CORS?

CORS (Cross-Origin Resource Sharing) allows the frontend (running on port 5173) to talk to the backend (running on port 8000). Without it, the browser would block the requests.

### What is SQLAlchemy?

SQLAlchemy is a Python library that lets you interact with databases using Python code instead of writing raw SQL queries. For example, `db.query(Post).all()` instead of `SELECT * FROM posts`.

### What is Axios?

Axios is a JavaScript library for making HTTP requests from the browser. It's used in `api.js` to send requests to the FastAPI backend.

### What is Vite?

Vite is a build tool that runs the React development server. It provides fast hot-reload (changes appear instantly in the browser).

## How to View Database Data

Run from the `backend/` folder:

```bash
# See all posts
sqlite3 -header -column blog.db "SELECT * FROM posts;"

# See a specific post
sqlite3 -header -column blog.db "SELECT * FROM posts WHERE id = 1;"

# See table structure
sqlite3 blog.db ".schema posts"
```

Or install the **SQLite Viewer** extension in VS Code and click on `blog.db`.

## Technologies Used

| Technology     | Purpose                          |
|---------------|----------------------------------|
| FastAPI       | Python web framework (backend)   |
| SQLAlchemy    | Database ORM (Python ↔ Database) |
| SQLite        | Lightweight file-based database  |
| Uvicorn       | ASGI server to run FastAPI       |
| React 19      | JavaScript UI library (frontend) |
| React Router  | Client-side page navigation      |
| Axios         | HTTP client for API requests     |
| Vite          | Frontend build tool / dev server |
