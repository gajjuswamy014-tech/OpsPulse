# OpsPulse – Server Monitoring Dashboard

## Project Description

OpsPulse is a MERN stack web application designed to provide a centralized dashboard for managing server information and viewing server health status.

## Features

- Dashboard with server summary statistics.
- Add new servers.
- Edit server information.
- Delete servers.
- View server details such as hostname, IP address and environment.
- Search servers.
- Filter servers based on status.
- Backend API health status.
- MongoDB database integration.

## Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- Mongoose

**Database**
- MongoDB Atlas

**Development Tools**
- Visual Studio Code
- Git and GitHub
- Code0 VS Code Extension

## Project Architecture

```text
OpsPulse/
│
├── client/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── server.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/gajjuswamy014-tech/OpsPulse.git
cd OpsPulse
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
```

### 3. Start the backend

```bash
npm run dev
```

### 4. Install frontend dependencies

Open another terminal:

```bash
cd OpsPulse/client
npm install
```

### 5. Start the frontend

```bash
npm run dev
```

Open the localhost URL displayed in the terminal.

## Testing

The following application workflows require testing:

- Backend API connection.
- MongoDB connection.
- Adding a server.
- Editing server details.
- Deleting a server.
- Searching and filtering servers.
- Dashboard statistics.

## Known Limitations

- MongoDB Atlas connectivity is currently under troubleshooting.
- Advanced real-time CPU, memory and disk monitoring is not yet implemented.
- CRUD operations require final end-to-end verification.

## Code0 Development Activities

This section will document 3–5 actual development activities performed using the Code0 VS Code extension.

Each activity will include:
- Development task.
- How Code0 assisted.
- Independent verification performed.
- Final outcome.

## Author

Gajanana - Developed as a MERN Stack Technical Assessment Project.
