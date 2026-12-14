# TaskMate – Smart Task Management System

## 1. Project Overview
TaskMate is a web-based task management application developed using the MERN stack. It helps users create, manage, update, and delete daily tasks in one place.

## 2. Problem Statement
Managing daily activities manually can be difficult. People may forget important tasks and struggle to track their progress. TaskMate provides a simple digital solution to organize tasks, set priorities, and monitor their status.

## 3. Features
- Create new tasks.
- View all available tasks.
- Edit existing tasks.
- Delete tasks.
- Set task priorities: Low, Medium, and High.
- Track task status: Pending, In Progress, and Completed.
- Add task descriptions and due dates.
- View task statistics.

## 4. Technologies Used

**Frontend:**
- React.js
- JavaScript
- HTML
- CSS
- Vite

**Backend:**
- Node.js
- Express.js

**Database:**
- MongoDB
- Mongoose

**Development Tools:**
- Visual Studio Code
- Git
- GitHub

## 5. Project Structure

```text
TaskMate/
├── frontend/
│   └── src/
│       ├── App.jsx
│       └── App.css
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   └── .gitignore
└── README.md
```

## 6. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## 7. Installation and Execution

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 8. Testing

The following backend operations were tested successfully:
- Creating a task.
- Retrieving tasks.
- Updating task details.
- Deleting tasks.
- MongoDB database connectivity.

## 9. Future Enhancements
- User authentication.
- Task search and filtering.
- Email reminders.
- Improved task analytics.

## 10. Author

Developed as part of the Frigga Cloud internship assessment.

GitHub: https://github.com/SakthiMeera-06
