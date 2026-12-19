TaskFlow – MERN Stack Task Manager

Project Overview

TaskFlow is a simple task management application developed using the MERN stack. It helps users organize their daily activities by adding, editing, deleting, and tracking tasks.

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
├── Backend/
│   ├── models/
│   ├── server.js
│   ├── package.json
│   └── .env
├── Frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── README.md
└── README.md

How to Run the Project

1. Start the Backend

cd Backend
npm install
npm start

2. Start the Frontend

Open another terminal:

cd Frontend
npm install
npm run dev

3. Open the Application

Visit:
http://localhost:5173/

Database

MongoDB Atlas is used to store task information, including task titles and completion status.

Learning Outcomes

- Learned how to build a MERN stack application.
- Practised REST API operations.
- Connected a React frontend to an Express backend.
- Used MongoDB Atlas for persistent data storage.
- Practised CRUD operations and input validation.