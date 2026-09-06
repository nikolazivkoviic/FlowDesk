from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_health():
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_register_and_login():
    register_response = client.post(
        "/users",
        json={
            "name": "Pytest User",
            "email": "pytest@example.com",
            "password": "Test12345"
        }
    )

    assert register_response.status_code == 201

    login_response = client.post(
        "/login",
        data={
            "username": "pytest@example.com",
            "password": "Test12345"
        }
    )

    assert login_response.status_code == 200

    data = login_response.json()

    assert "access_token" in data
    assert data["token_type"] == "bearer"


def test_me_endpoint():
    register_response = client.post(
        "/users",
        json={
            "name": "Me Test User",
            "email": "me@example.com",
            "password": "Test12345"
        }
    )

    assert register_response.status_code == 201

    login_response = client.post(
        "/login",
        data={
            "username": "me@example.com",
            "password": "Test12345"
        }
    )

    assert login_response.status_code == 200

    token = login_response.json()["access_token"]

    response = client.get(
        "/users/me",
        headers={
            "Authorization": f"Bearer {token}"
        }
    )

    assert response.status_code == 200

    data = response.json()

    assert data["name"] == "Me Test User"
    assert data["email"] == "me@example.com"


def test_create_and_get_project():
    register_response = client.post(
        "/users",
        json={
            "name": "Project Test User",
            "email": "project@example.com",
            "password": "Test12345"
        }
    )

    assert register_response.status_code == 201

    login_response = client.post(
        "/login",
        data={
            "username": "project@example.com",
            "password": "Test12345"
        }
    )

    assert login_response.status_code == 200

    token = login_response.json()["access_token"]

    headers = {
        "Authorization": f"Bearer {token}"
    }

    create_response = client.post(
        "/projects",
        json={
            "name": "Test Project",
            "description": "Created by pytest"
        },
        headers=headers
    )

    assert create_response.status_code == 201

    project = create_response.json()

    assert project["name"] == "Test Project"

    project_id = project["id"]

    get_response = client.get(
        f"/projects/{project_id}",
        headers=headers
    )

    assert get_response.status_code == 200

    data = get_response.json()

    assert data["id"] == project_id
    assert data["name"] == "Test Project"


def test_create_and_get_task():
    register_response = client.post(
        "/users",
        json={
            "name": "Task Test User",
            "email": "task@example.com",
            "password": "Test12345"
        }
    )

    assert register_response.status_code == 201

    login_response = client.post(
        "/login",
        data={
            "username": "task@example.com",
            "password": "Test12345"
        }
    )

    assert login_response.status_code == 200

    token = login_response.json()["access_token"]

    headers = {
        "Authorization": f"Bearer {token}"
    }

    project_response = client.post(
        "/projects",
        json={
            "name": "Task Test Project",
            "description": "Project for task test"
        },
        headers=headers
    )

    assert project_response.status_code == 201

    project_id = project_response.json()["id"]
    user_id = register_response.json()["id"]

    task_response = client.post(
        "/tasks",
        json={
            "title": "Pytest Task",
            "description": "Created by pytest",
            "project_id": project_id,
            "assigned_to": user_id,
            "status": "todo",
            "priority": "medium"
        },
        headers=headers
    )

    assert task_response.status_code == 201

    task = task_response.json()

    assert task["title"] == "Pytest Task"
    assert task["project_id"] == project_id
    assert task["assigned_to"] == user_id

    task_id = task["id"]

    get_response = client.get(
        f"/tasks/{task_id}",
        headers=headers
    )

    assert get_response.status_code == 200

    data = get_response.json()

    assert data["id"] == task_id
    assert data["title"] == "Pytest Task"


def test_user_cannot_access_other_users_project():
    # User 1
    user1 = client.post(
        "/users",
        json={
            "name": "User One",
            "email": "user1@example.com",
            "password": "Test12345"
        }
    )

    assert user1.status_code == 201

    login1 = client.post(
        "/login",
        data={
            "username": "user1@example.com",
            "password": "Test12345"
        }
    )

    assert login1.status_code == 200

    token1 = login1.json()["access_token"]

    headers1 = {
        "Authorization": f"Bearer {token1}"
    }

    project_response = client.post(
        "/projects",
        json={
            "name": "User One Project",
            "description": "Private project"
        },
        headers=headers1
    )

    assert project_response.status_code == 201

    project_id = project_response.json()["id"]

    # User 2
    user2 = client.post(
        "/users",
        json={
            "name": "User Two",
            "email": "user2@example.com",
            "password": "Test12345"
        }
    )

    assert user2.status_code == 201

    login2 = client.post(
        "/login",
        data={
            "username": "user2@example.com",
            "password": "Test12345"
        }
    )

    assert login2.status_code == 200

    token2 = login2.json()["access_token"]

    headers2 = {
        "Authorization": f"Bearer {token2}"
    }

    # User 2 pokušava da pristupi projektu User 1
    response = client.get(
        f"/projects/{project_id}",
        headers=headers2
    )

    assert response.status_code == 404
    assert response.json() == {
        "detail": "Project not found"
    }