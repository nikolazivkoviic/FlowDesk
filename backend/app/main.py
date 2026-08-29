from fastapi import FastAPI, Depends, HTTPException 
from sqlalchemy.orm import Session
from pydantic import BaseModel
from app.database import SessionLocal, engine 
from app import models 

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

app = FastAPI()

models.Base.metadata.create_all(bind=engine)


class User(BaseModel):
    name: str
    email: str

class Project(BaseModel):
    name: str
    description: str | None=None
    owner_id: int


@app.get("/")
def root():
    return {"message": "FlowDesk API is running"}


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/users/{user_id}")
def get_user(user_id: int, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.id == user_id).first()

    if not user:
        raise HTTPException(
            status_code=404, 
            detail="User not found"
        )
    return user


@app.post("/users")
def create_user(user: User, db: Session = Depends(get_db)):
    existing_user = (
        db.query(models.User)
        .filter(models.User.email == user.email)
        .first()
    )

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    db_user = models.User(
        name=user.name,
        email=user.email
    )

    db.add(db_user)
    db.commit()
    db.refresh(db_user)

    return db_user


@app.get("/users")
def get_users( db: Session = Depends(get_db)):
    return db.query(models.User).all()

@app.post("/projects")
def create_project(project: Project, db: Session = Depends(get_db)):
    db_project = models.Project(
        name=project.name,
        description=project.description,
        owner_id=project.owner_id
    )

    db.add(db_project)
    db.commit()
    db.refresh(db_project)

    return db_project

@app.get("/projects")
def get_projects(db: Session = Depends(get_db)):
    return db.query(models.Project).all()

@app.get("/projects/{project_id}")
def get_project(project_id: int, db: Session = Depends(get_db)):
    project = (
        db.query(models.Project)
        .filter(models.Project.id == project_id)
        .first()
    )

    if not project:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )
    return project
    