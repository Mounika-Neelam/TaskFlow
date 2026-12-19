TaskFlow – MERN Stack Task Manager

Project Overview

TaskFlow is a simple task management application built using the MERN stack. It helps users organize their daily activities by adding, editing, deleting, and tracking tasks.

Technologies Used

- MongoDB Atlas – Database
- Express.js – Backend framework
- React.js – Frontend library
- Node.js – JavaScript runtime
- CSS – Styling

Features

- Add new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed or pending
- Filter tasks by All, Pending, and Completed
- Input validation
- Success and error messages
- Store tasks in MongoDB Atlas
- Tasks remain saved after refreshing the page

Project Structure

TaskFlow/
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
├── .gitignore
└── README.md

Prerequisites

- Node.js installed
- MongoDB Atlas account
- Git installed

How to Run the Project

1. Clone the Repository

git clone https://github.com/Mounika-Neelam/TaskFlow.git
cd TaskFlow

2. Configure and Start the Backend

Open a terminal and run:

cd backend
npm install

Create a ".env" file inside the "backend" folder and add:

MONGO_URI=your_mongodb_connection_string
PORT=5000

Replace the placeholder with your own MongoDB Atlas connection string.

Start the backend:

npm start

The backend runs at:

"http://localhost:5000"

3. Configure and Start the Frontend

Open another terminal in the project folder and run:

cd frontend
npm install
npm run dev

4. Open the Application

Visit:

"http://localhost:5173/"

Database

MongoDB Atlas is used to store task information, including task titles and completion status. This allows tasks to remain available after refreshing the application.

Learning Outcomes

- Learned how to build a MERN stack application.
- Practised REST API operations.
- Connected a React frontend to an Express backend.
- Used MongoDB Atlas for persistent data storage.
- Practised CRUD operations and input validation.

Security Note

The actual ".env" file containing database credentials should never be committed or uploaded to GitHub. Use your own environment variables when setting up the project.