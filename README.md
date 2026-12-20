# FlowDesk

FlowDesk is a full-stack project and task management application built with FastAPI, React, TypeScript, and PostgreSQL.

The application allows authenticated users to create projects, organize tasks, manage priorities, and track progress through a responsive web interface.

## Features

### Authentication & Security
- User registration and login
- Password hashing
- JWT access tokens
- Protected frontend routes
- Backend authentication
- Project and task ownership validation

### Project Management
- Create projects
- View owned projects
- Edit project details
- Delete projects without associated tasks
- Restrict access to other users' projects

### Task Management
- Create, view, update, and delete tasks
- Associate tasks with projects
- Manage task statuses and priorities
- Assign tasks to the current user
- Restrict access to tasks belonging to other users

### Dashboard
- View project and task information
- Navigate between application pages
- Responsive interface

## Tech Stack

| Backend | Frontend |
|---|---|
| Python | React |
| FastAPI | TypeScript |
| PostgreSQL | Vite |
| SQLAlchemy | React Router |
| Alembic | Axios |
| Pydantic | CSS |
| JWT | |
| Pytest | |

## Architecture

```mermaid
flowchart TD
    A[React Frontend] -->|HTTP requests| B[FastAPI]
    B --> C[Authentication]
    B --> D[Project and Task Routes]
    C --> E[SQLAlchemy]
    D --> E
    E --> F[(PostgreSQL)]
```

The frontend communicates with the FastAPI backend through a REST API.

The backend handles authentication, data validation, business rules, and database operations.

SQLAlchemy manages database access, while Alembic manages schema migrations.

## Project Structure

```text
FlowDesk/
├── backend/
│   ├── app/
│   │   ├── routers/
│   │   │   ├── auth.py
│   │   │   ├── users.py
│   │   │   ├── projects.py
│   │   │   └── tasks.py
│   │   ├── main.py
│   │   ├── database.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   ├── security.py
│   │   └── dependencies.py
│   ├── alembic/
│   ├── tests/
│   ├── alembic.ini
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.ts
├── .gitignore
└── README.md
```

## Database Design

FlowDesk uses three main entities.

```mermaid
erDiagram
    USER ||--o{ PROJECT : owns
    PROJECT ||--o{ TASK : contains
    USER o|--o{ TASK : assigned_to
```

### User

- `id`
- `name`
- `email`
- `hashed_password`

### Project

- `id`
- `name`
- `description`
- `owner_id`

### Task

- `id`
- `title`
- `description`
- `status`
- `priority`
- `project_id`
- `assigned_to`

A user can own multiple projects.

A project can contain multiple tasks.

Each task belongs to a project and can optionally be assigned to a user.

## Authentication & Authorization

FlowDesk uses JWT access tokens.

The authentication flow works as follows.

1. The user registers an account.
2. The backend hashes the password before storing it.
3. The user submits login credentials.
4. The backend verifies the password.
5. The backend creates a JWT access token.
6. The frontend sends the token with protected requests.
7. The backend validates the token and checks resource ownership.

Protected API requests use the following header.

```http
Authorization: Bearer <access_token>
```

Users can access only their own projects and associated tasks.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/login` | Authenticate a user |

### Users

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users` | Register a user |
| GET | `/users/me` | Get the authenticated user |

### Projects

| Method | Endpoint | Description |
|---|---|---|
| POST | `/projects` | Create a project |
| GET | `/projects` | List owned projects |
| GET | `/projects/{project_id}` | Get a project |
| PUT | `/projects/{project_id}` | Update a project |
| DELETE | `/projects/{project_id}` | Delete a project |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| POST | `/tasks` | Create a task |
| GET | `/tasks` | List accessible tasks |
| GET | `/tasks/{task_id}` | Get a task |
| PUT | `/tasks/{task_id}` | Update a task |
| DELETE | `/tasks/{task_id}` | Delete a task |

### System

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API information |
| GET | `/health` | Health check |

## Getting Started

### Prerequisites

Install the following tools before running the application.

- Python 3.10 or newer
- Node.js and npm compatible with the installed Vite version
- PostgreSQL
- Git

### 1. Clone the Repository

Replace `<repository-url>` with the GitHub repository URL.

```bash
git clone <repository-url>
cd FlowDesk
```

### 2. Set Up the Backend

Navigate to the backend folder.

```bash
cd backend
```

Create a virtual environment.

```bash
python -m venv venv
```

Activate it on Windows PowerShell.

```powershell
.\venv\Scripts\Activate.ps1
```

On macOS or Linux.

```bash
source venv/bin/activate
```

Install dependencies.

```bash
python -m pip install -r requirements.txt
```

### 3. Configure PostgreSQL

Create a PostgreSQL database for FlowDesk.

Configure the backend environment variables using your local database credentials and a secure JWT secret.

Keep your local `.env` file outside version control.

Never commit passwords, database credentials, or JWT secrets to GitHub.

### 4. Run Database Migrations

From the backend directory, run.

```bash
alembic upgrade head
```

This applies the existing database migrations.

### 5. Start the Backend

```bash
uvicorn app.main:app --reload
```

The API should be available at

```text
http://127.0.0.1:8000
```

Swagger API documentation is available at

```text
http://127.0.0.1:8000/docs
```

### 6. Set Up the Frontend

Open a new terminal from the project root.

```bash
cd frontend
```

Install dependencies.

```bash
npm install
```

Start the development server.

```bash
npm run dev
```

Open the URL shown in the terminal, usually

```text
http://localhost:5173
```

The backend and PostgreSQL must also be running.

## Testing

The backend includes automated tests using Pytest and FastAPI TestClient.

Current test coverage includes

- Health check
- User registration and login
- Authenticated user information
- Project creation and retrieval
- Task creation and retrieval
- Project access restrictions

Configure the test database before running tests.

From the backend directory, run.

```bash
python -m pytest
```

Use a dedicated test database to avoid modifying development data.

## Screenshots

The following application screens are intended for the project gallery.

- Login
- Dashboard
- Projects
- Tasks

## Future Improvements

Potential improvements include

- Team collaboration
- Role-based access control
- Task deadlines
- Activity history
- Docker support
- CI/CD pipelines
- Additional automated tests
- Production deployment

## Project Goals

FlowDesk was developed as a personal software engineering portfolio project.

The project focuses on

- REST API design
- Relational database modeling
- Authentication and authorization
- Full-stack integration
- Automated testing
- Maintainable code organization