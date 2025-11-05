# UW Course Planner

---

A clean, minimal full-stack web application for University students to plan their course schedules with real-time conflict detection.

---

## 📘 Table of Contents

- [🖼️ Preview](#️-preview)
- [✨ Features](#-features)
- [🧠 Tech Stack](#-tech-stack)
- [⚙️ Prerequisites](#️-prerequisites)
- [🚀 Installation & Setup](#-installation--setup)
- [▶️ Running the Application](#️-running-the-application)
- [💻 Usage](#-usage)
- [📊 Sample Data](#-sample-data)
- [🛠️ Troubleshooting](#️-troubleshooting)
- [🧩 Development Notes](#-development-notes)
- [👩‍💻 Author](#-author)

---

## 🖼️ Preview
![App Screenshot](docs/demo-1.png)
![App Screenshot 2](docs/demo-2.png)

## ✨ Features

- **User Authentication** - JWT-based login system
- **Course Browsing** - View all available courses and sections
- **Schedule Building** - Create multiple schedule versions
- **Conflict Detection** - Automatically prevents time conflicts
- **Clean UI** - Modern gradient design with smooth animations

## 🧠 Tech Stack

**Backend:**
- Flask 3.0 (Python 3.10+)
- PostgreSQL with psycopg3
- SQLAlchemy ORM
- JWT authentication
- Single-file architecture (280 lines)

**Frontend:**
- React 18
- Axios for API calls
- Single-component architecture (230 lines)
- Pure CSS with gradients

## ⚙️ Prerequisites

- Python 3.10 or higher
- PostgreSQL 15+
- Node.js 16+
- npm

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/NehaKotwal/UWPlanner.git
cd UWPlanner
```

### 2. Setup PostgreSQL

**Start PostgreSQL:**
```bash
# macOS (Homebrew)
brew services start postgresql@16

# Linux
sudo service postgresql start
```

**Create Database:**
```bash
createdb uw_course_planner
```

### 3. Setup Backend

```bash
cd backend

# Create virtual environment (optional but recommended)
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate

# Install dependencies
pip install Flask Flask-SQLAlchemy Flask-CORS Flask-Bcrypt Flask-JWT-Extended psycopg

# Seed database with sample data
python seed.py
```

You should see:
```
✓ Database seeded!
✓ Created 8 courses with 19 sections
✓ Login: student@uw.edu / password
```

### 4. Setup Frontend

```bash
cd frontend

# Install dependencies
npm install
```

## ▶️ Running the Application

### Start Backend (Terminal 1)

```bash
cd backend
source .venv/bin/activate  # If using virtual environment
python app.py
```

Backend will start on: **http://localhost:5000**

### Start Frontend (Terminal 2)

```bash
cd frontend
npm start
```

Frontend will open automatically at: **http://localhost:3000**

## 💻 Usage

### Login

Use the pre-seeded test account:
- **Email:** `student@uw.edu`
- **Password:** `password`

### Browse Courses

1. Click **"Courses"** tab
2. Click any course to view available sections
3. See instructor, time, location, and available seats

### Build Schedule

1. Click **"My Schedules"** tab
2. Click **"+ New Schedule"**
3. Enter a name (e.g., "Winter 2025")
4. Go back to **Courses** tab
5. Click **"Add to Schedule"** on any section

### Test Conflict Detection

Try adding these conflicting courses:
- **CSE 142 Section A** + **CSE 142 Section C** (both MWF 9:30-10:20)
- **CSE 333 Section A** + **PHYS 121 Section A** (both MWF 14:30-15:20)
- **CSE 143 Section B** + **CSE 332 Section B** (both TTh 10:30-11:50)

The system will prevent adding conflicting courses and show which course conflicts.

## 📊 Sample Data

The seed script creates:

**8 Courses:**
- CSE 142, 143, 311, 332, 333
- MATH 126, 308
- PHYS 121

**19 Course Sections:**
- Multiple sections per course
- Various times: MWF, TTh schedules
- Intentional conflicts for testing

**2 Test Users:**
- student@uw.edu / password
- test@uw.edu / password

### Auto-Detection

- **PostgreSQL Username**: Automatically detects system username (works on macOS and Linux)
- **JWT Token Format**: Handles string/integer conversions automatically

## 🛠️ Troubleshooting

### PostgreSQL Connection Issues

**Error: "role does not exist"**
```bash
# Create your PostgreSQL user
createuser -s $(whoami)
```

**Error: "database does not exist"**
```bash
dropdb uw_course_planner
createdb uw_course_planner
cd backend
python seed.py
```

### Port Already in Use

**Backend (port 5000):**
```bash
pkill -f "python app.py"
```

**Frontend (port 3000):**
```bash
pkill -f "react-scripts"
```

### JWT Token Issues

If you see "Subject must be a string" error:
1. Click **Logout** in the app
2. Or clear browser storage:
   - Press F12 → Console tab
   - Type: `localStorage.clear()`
   - Refresh page
3. Login again

### Old Token After Code Updates

Always logout and login again after pulling code updates to get fresh tokens.

## 🧩 Development Notes

### Reseed Database

To reset with fresh data:
```bash
cd backend
python seed.py
```

This will drop all tables and recreate them with sample data.

**Quick Start:**
```bash
# Terminal 1 - Backend
cd backend && python app.py

# Terminal 2 - Frontend
cd frontend && npm start

# Browser - Login
Open http://localhost:3000
Login: student@uw.edu / password
```

## 👩‍💻 Author

**Neha Kotwal** 

Master's in Computer Science @ University of Washington
[GitHub](https://github.com/NehaKotwal) | [LinkedIn](https://www.linkedin.com/in/neha-kotwal-010794135/)

---

Made with ❤️ by Neha Kotwal