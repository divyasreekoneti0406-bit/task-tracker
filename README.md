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
1. Understanding the Routes in routes/tasks.js
Review prompt: Explain each route, its HTTP method, functionality, database interaction, and response.
GET /api/tasks — Retrieves all tasks from MongoDB using Task.find(), sorts them by creation date (newest first), and
returns JSON. A fetch failure returns status 500.
POST /api/tasks — Checks whether the title is missing or blank. Invalid input returns 400. Otherwise Task.create()
saves the task and returns it with status 201. Creation failures return 500.
PUT /api/tasks/:id — Updates a task by ID using Task.findByIdAndUpdate(). new: true returns the updated document
and runValidators: true runs schema validators. Returns 404 if no task is found.
DELETE /api/tasks/:id — Deletes a task by ID using Task.findByIdAndDelete(). Returns a success message when deleted, or 404 if the task does not exist.
What to verify: Compare each method, URL, database operation, validation, and response with the actual routes/tasks.js file.

2. Adding an Edit Task Title Feature
Review prompt: Add an edit feature that allows users to modify an existing task title.
Proposed implementation: Add an Edit button for each task, show an input when clicked, allow title changes, provide
Save and Cancel actions, send a PUT request with the updated title, and refresh the task list after a successful save.
Example request:
PUT /api/tasks/:id
{ "title": "Updated Task Title" }
The existing PUT route accepts an update object and can update the title. The frontend edit interface still needs to be
implemented and tested before this feature can be described as complete.
Test checklist: Create a task and edit it; save and confirm the new title; refresh and confirm it remains; cancel another
edit and confirm the original title remains; try an empty title and check validation.

3. Reviewing Error Handling
Review prompt: Review error handling in backend routes and frontend API requests, and identify missing checks or
improvements.
GET request: Check response.ok before parsing response data so HTTP errors are not treated as successful
responses.
POST request: addTask checks response status, but should also catch network failures with try-catch.
PUT request: toggleTask should check response status and handle network errors.
DELETE request: deleteTask should check whether deletion succeeded and show an error if it failed.
Backend routes: PUT and DELETE currently return status 400 for all caught errors. Consider distinguishing invalid
IDs/input from unexpected server or database failures.
Input validation: Validate task titles and allow only expected fields during updates.
What to verify: Review fetch calls and try-catch blocks, then test failed requests and invalid inputs. Record only
checks actually performed.