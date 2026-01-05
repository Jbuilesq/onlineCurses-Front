# Online Courses Platform

This project is a simple **online courses management platform** developed as part of a technical assessment.

It allows administrators to create, edit, publish/unpublish, and delete courses, as well as manage their lessons.  
The project follows good practices in both **backend (Clean Architecture)** and **frontend (React)**.

---

## 🧱 Project Structure

The project is divided into two main parts:

├── backend/ # ASP.NET Core Web API
├── frontend/ # React application
└── README.md

---

## 🚀 Technologies Used

### Backend
- .NET 9
- ASP.NET Core Web API
- Entity Framework Core
- MySQL
- Clean Architecture
- JWT Authentication
- Docker & Docker Compose

### Frontend
- React
- Axios
- CSS (custom design system)
- Responsive layout (Grid / Flexbox)

---

## ⚙️ Prerequisites

Make sure you have the following installed:

- **Docker** (recommended)
- **Docker Compose**
- **Node.js** (v18+ recommended)
- **npm** or **yarn**

---

## 🐳 Running the Project with Docker (Recommended)

### 1️⃣ Clone the repository
```bash
git clone https://github.com/Jbuilesq/onlineCurses-Front
```
# Start backend services

From the root or backend folder:
```bash
docker compose up --build
```
This will start:

API

MySQL database

The backend will be available at:
```bash
http://localhost:6003

```
Running the Frontend
# Go to the frontend folder
```bash
 cd frontend
```
# Install dependencies
```bash
 npm install
```
Start the development server
```bash
npm run dev
```

# API Configuration (Frontend)

The frontend connects to the backend using Axios.

Example configuration:

```bash
const API_URL = 'http://localhost:6003';
```

Author

Juan David Builes Quiroz

Junior Software Developer