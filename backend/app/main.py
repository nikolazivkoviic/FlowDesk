from fastapi import FastAPI

from app.routers import auth, users, projects, tasks

app = FastAPI(
    title="FlowDesk API",
    version="1.0.0",
)
app.include_router(auth.router)
app.include_router(users.router)
app.include_router(projects.router)
app.include_router(tasks.router)

@app.get("/")
def root():
    return {
        "message": "FlowDesk API is running"
    }


@app.get("/health")
def health():
    return {
        "status": "ok"
    }