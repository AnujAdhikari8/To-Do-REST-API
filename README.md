# To-Do List Application with JWT Authentication

A full-stack To-Do List application built using React, Node.js, Express.js, and MongoDB. The application allows users to register, log in, and securely manage their personal tasks.

## Features

### Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected dashboard.
- User-specific task management.
- JWT stored in React memory.

### Task Management
- Create new tasks.
- View all personal tasks.
- Edit task details.
- Mark tasks as completed or pending.
- Delete tasks.
- Filter tasks by completion status.

### User Interface
- React-based responsive interface.
- Loading skeletons.
- Error notifications.
- Login and registration pages.

## Technologies Used

**Frontend:** React, Vite, Axios, React Router, CSS.

**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs.

**Development Tools:** Visual Studio Code, Postman, MongoDB Atlas, Git, GitHub.

## Project Structure

```text
todo-rest-api/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── .gitignore
├── README.md
└── To-Do REST API.postman_collection.json
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/AnujAdhikari8/To-Do-REST-API.git
cd To-Do-REST-API
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=1d
```

Start the backend:

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite, usually `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/signup | Register a user |
| POST | /api/auth/login | Log in a user |
| GET | /api/tasks | Get personal tasks |
| POST | /api/tasks | Create a task |
| GET | /api/tasks/:id | Get a single task |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

Task endpoints require a valid JWT access token in the Authorization header.

## Database Configuration

This project uses MongoDB Atlas. Create a MongoDB database, configure the connection string in the backend `.env` file, and allow your development IP address through Atlas Network Access.

## Security

- Passwords are hashed before being stored.
- JWT authentication protects task routes.
- Users can only access their own tasks.
- Environment variables are excluded from Git.
- Authentication tokens are stored in React memory rather than local storage.

## Author

**Anuj Adhikari**

International American University

CSE220 – Principles of Software Engineering

## GitHub Repository

https://github.com/AnujAdhikari8/To-Do-REST-API