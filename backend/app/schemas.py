from typing import Literal

from pydantic import BaseModel


TaskStatus = Literal["todo", "in_progress", "done"]
TaskPriority = Literal["low", "medium", "high"]


class UserCreate(BaseModel):
    name: str
    email: str
    password: str


class UserResponse(BaseModel):
    id: int
    name: str
    email: str

    model_config = {
        "from_attributes": True
    }


class ProjectCreate(BaseModel):
    name: str
    description: str | None = None


class ProjectUpdate(BaseModel):
    name: str | None = None
    description: str | None = None


class ProjectResponse(BaseModel):
    id: int
    name: str
    description: str | None = None
    owner_id: int

    model_config = {
        "from_attributes": True
    }


class TaskCreate(BaseModel):
    title: str
    description: str | None = None
    project_id: int
    assigned_to: int | None = None
    status: TaskStatus = "todo"
    priority: TaskPriority = "medium"


class TaskUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    project_id: int | None = None
    assigned_to: int | None = None
    status: TaskStatus | None = None
    priority: TaskPriority | None = None


class TaskResponse(BaseModel):
    id: int
    title: str
    description: str | None = None
    project_id: int
    assigned_to: int | None = None
    status: TaskStatus
    priority: TaskPriority

    model_config = {
        "from_attributes": True
    }