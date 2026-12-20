# FlowDesk

FlowDesk is a full-stack project and task management application built with FastAPI, React, TypeScript, and PostgreSQL.

The application enables users to register, authenticate, manage their own projects, and organize tasks through a responsive web interface.

## Features

### Authentication & Security

- User registration and login
- Password hashing
- JWT-based authentication
- Protected frontend routes
- Backend authorization
- Project and task ownership validation

### Project Management

- Create, view, update, and delete projects
- View projects belonging to the authenticated user
- Prevent unauthorized access to other users' projects
- Prevent deletion of projects containing tasks

### Task Management

- Create, view, update, and delete tasks
- Associate tasks with projects
- Manage task statuses and priorities
- Assign tasks to the authenticated user
- Restrict access to other users' tasks

### Dashboard

- View project and task information
- Navigate between application sections
- Responsive interface

## Tech Stack

| Backend | Purpose |
|---|---|
| Python | Programming language |
| FastAPI | REST API framework |
| PostgreSQL | Relational database |
| SQLAlchemy | Database ORM |
| Alembic | Database migrations |
| Pydantic | Data validation |
| python-jose | JWT handling |
| pwdlib | Password hashing |
| Pytest | Automated testing |
| Uvicorn | ASGI server |

| Frontend | Purpose |
|---|---|
| React | User interface |
| TypeScript | Static typing |
| Vite | Development server and production builds |
| React Router | Client-side routing |
| Axios | HTTP requests |
| CSS | Styling and responsive layouts |

## Architecture

```mermaid
flowchart TD
    A[React + TypeScript] -->|HTTP requests| B[FastAPI]
    B --> C[Authentication]
    B --> D[Projects and Tasks]
    C --> E[SQLAlchemy]
    D --> E
    E --> F[(PostgreSQL)]
```

The frontend communicates with the backend through a REST API.

FastAPI handles requests, authentication, validation, and business rules.

SQLAlchemy provides database access, while Alembic manages database schema migrations.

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
│   │   ├── conftest.py
│   │   └── test_main.py
│   ├── alembic.ini
│   └── requirements.txt
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── types/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.ts
├── .env.example
├── .gitignore
└── README.md
```

## Database Design

FlowDesk uses three main database entities.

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

Each project can contain multiple tasks.

A task belongs to a project and can optionally be assigned to a user. The API restricts task assignment to the authenticated user.

## Authentication & Authorization

FlowDesk uses JWT access tokens for authentication.

### Authentication Flow

1. A user registers an account.
2. The backend hashes the password before storing it.
3. The user logs in with their credentials.
4. The backend verifies the password.
5. The backend generates a JWT access token.
6. The frontend sends the token with protected requests.
7. The backend validates the token and checks resource ownership.

Protected requests include the following HTTP header.

```http
Authorization: Bearer <access_token>
```

Project and task ownership is validated on the backend.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/login` | Authenticate a user |

The login endpoint accepts `application/x-www-form-urlencoded` data with `username` and `password` fields. Use your registered email address as the username.

On successful authentication, the API returns a JWT access token for accessing protected endpoints.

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

Before running FlowDesk, install the following tools.

- Python
- Node.js and npm compatible with the project's Vite version
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/nikolazivkoviic/FlowDesk.git
cd FlowDesk
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` in the project root.

On Windows PowerShell

```powershell
Copy-Item .env.example .env
```

On macOS or Linux

```bash
cp .env.example .env
```

Create a PostgreSQL database for FlowDesk and update `.env` with your local credentials.

The application requires the following variables.

```env
DATABASE_URL=postgresql+psycopg2://YOUR_USER:YOUR_PASSWORD@localhost:5432/flowdesk
SECRET_KEY=replace_with_a_secure_random_key
```

Replace the placeholder values before starting the application.

Generate a random JWT secret with

```bash
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

Copy the generated value into `SECRET_KEY` in your local `.env` file.

Keep `.env` private. Never commit database passwords or JWT secrets.

### 3. Set Up the Backend

Navigate to the backend directory.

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

On macOS or Linux

```bash
source venv/bin/activate
```

Install dependencies.

```bash
python -m pip install -r requirements.txt
```

Apply database migrations.

```bash
alembic upgrade head
```

Start the backend server.

```bash
uvicorn app.main:app --reload
```

The API is available at

http://127.0.0.1:8000

Interactive Swagger documentation is available at

http://127.0.0.1:8000/docs

### 4. Set Up the Frontend

Open a new terminal from the project root.

```bash
cd frontend
```

Install dependencies.

```bash
npm ci
```

Start the development server.

```bash
npm run dev
```

Open the URL displayed in the terminal, usually

http://localhost:5173

Keep the backend and frontend servers running while using the application.

## Testing

The backend includes automated tests using Pytest and FastAPI TestClient.

Current tests cover

- API health check
- User registration and login
- Authenticated user information
- Project creation and retrieval
- Task creation and retrieval
- Project ownership restrictions

### Test Database Configuration

Create a separate PostgreSQL database for automated tests, for example `flowdesk_test`.

Add the following variable to your local `.env` file and replace the placeholder credentials.

```env
TEST_DATABASE_URL=postgresql+psycopg2://YOUR_USER:YOUR_PASSWORD@localhost:5432/flowdesk_test
```

**Warning:** The test fixture drops and recreates database tables before each test.

Always use a dedicated test database. Never point `TEST_DATABASE_URL` to the development or production database.

### Run Backend Tests

From the backend directory, with the virtual environment activated, run

```bash
python -m pytest
```

## Frontend Build

From the frontend directory, run

```bash
npm run build
```

This checks TypeScript compilation and creates a production build in `dist/`.

## Future Improvements

- Team collaboration and role-based access control
- Task deadlines and activity history
- Docker support and CI/CD pipelines

## Project Goals

FlowDesk is a personal software engineering portfolio project.

The project focuses on

- REST API design
- Relational database modeling
- Authentication and authorization
- Frontend and backend integration
- Automated testing
- Maintainable application architecture