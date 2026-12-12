# To-Do List REST API

## Project Description

This project is a To-Do List REST API developed using Node.js, Express.js, and MongoDB. It allows users to create, view, update, delete, and filter tasks. MongoDB is used to store task information permanently.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Postman
- dotenv
- CORS

## Features

- Create a new task.
- Retrieve all tasks.
- Retrieve a single task using its ID.
- Update an existing task.
- Delete a task.
- Filter tasks by completion status.
- Validate task information.
- Handle errors with appropriate HTTP status codes.

## Task Information

Each task contains:

- `title`: Required task title.
- `description`: Optional task description.
- `isCompleted`: Completion status (default: false).
- `dueDate`: Optional task deadline.
- `createdAt`: Task creation date.
- `updatedAt`: Last update date.

## Installation and Setup

1. Clone or download the project.
2. Open the project folder in VS Code.
3. Install the dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the root directory and add:

   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   ```

5. Replace the example MongoDB connection string with your own MongoDB Atlas connection string.

6. Start the development server:

   ```bash
   npm run dev
   ```

The server will run at `http://localhost:5000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a single task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks?completed=true` | Get completed tasks |
| GET | `/api/tasks?completed=false` | Get incomplete tasks |

## Testing

The API endpoints were tested using Postman. The tests include creating tasks, retrieving tasks, updating tasks, deleting tasks, filtering tasks, and checking error responses.

The exported Postman collection is included in this project:

`To-Do REST API.postman_collection.json`

## Database

MongoDB Atlas is used as the cloud database. Mongoose provides the schema and database operations for storing and managing tasks.

## Security Note

The `.env` file contains private database credentials and should never be uploaded to GitHub. It is excluded using `.gitignore`.

## Conclusion

This project demonstrates how to develop a REST API using Node.js, Express.js, and MongoDB. It provides basic CRUD operations, data validation, database connectivity, and error handling.