# Task Tracker
A simple full-stack task tracker built with the MERN stack. Users can add tasks, mark
  them as completed and delete them. Data is stored in MongoDB Atlas.

## Features- Add a new task- View all tasks, newest first- Click a task to mark it done or undo it- Delete a task- Validation for empty titles- Error message when the server cannot be reached

## Technologies Used- MongoDB Atlas with Mongoose- Express.js and Node.js- React.js with Vite- Code0 VS Code extension

## Architecture
The React client sends requests to a REST API built with Express. The API reads and
  writes tasks in MongoDB through a Mongoose model.- client: React frontend- server/models/Task.js: Mongoose schema- server/routes/tasks.js: CRUD routes- server/index.js: server setup and database connection

API endpoints: GET /api/tasks, POST /api/tasks, PUT /api/tasks/:id, DELETE /api/tasks/:id

## Setup and Installation
1. Clone the repository.
2. In the server folder run `npm install`.
3. Create a `.env` file in the server folder with:
   - MONGO_URI=your MongoDB Atlas connection string
   - PORT=5000
4. In the client folder run `npm install`.

## How to Run
1. In the server folder run `npm run dev`. It prints "MongoDB connected".
2. In the client folder run `npm run dev`.
3. Open the link shown in the terminal, usually http://localhost:5173.

## Screenshots
![Task Tracker app](Output1.PNG)
![Task Tracker app](Output2.PNG)

## Testing
I tested these workflows manually: adding a task, adding an empty task, marking a task
done and undoing it, deleting a task, and loading the page with the server stopped.

## Known Limitations
- No user login
- Task titles cannot be edited
- No automated tests

## AI Development Experience with Code0
(Write here only what you actually did with Code0.)