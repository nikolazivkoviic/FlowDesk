import { useEffect, useState } from "react"
import apiClient from "../api/client"
import type { Task } from "../types/task"
import type { Project } from "../types/project"
import Navbar from "../components/Navbar"

function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [projects, setProjects] = useState<Project[]>([])

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [projectId, setProjectId] = useState<number | "">("")
  const [status, setStatus] =
    useState<"todo" | "in_progress" | "done">("todo")
  const [priority, setPriority] =
    useState<"low" | "medium" | "high">("medium")

  const [editingTaskId, setEditingTaskId] =
    useState<number | null>(null)
  const [editTitle, setEditTitle] = useState("")
  const [editDescription, setEditDescription] = useState("")
  const [editStatus, setEditStatus] =
    useState<"todo" | "in_progress" | "done">("todo")
  const [editPriority, setEditPriority] =
    useState<"low" | "medium" | "high">("medium")

  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(true)

  const loadTasks = async () => {
    try {
      setLoading(true)

      const response = await apiClient.get("/tasks")

      setTasks(response.data)
      setMessage("")
    } catch {
      setMessage("Could not load tasks")
    } finally {
      setLoading(false)
    }
  }

  const loadProjects = async () => {
    try {
      const response = await apiClient.get("/projects")
      setProjects(response.data)
    } catch {
      setMessage("Could not load projects")
    }
  }

  useEffect(() => {
    loadTasks()
    loadProjects()
  }, [])

  const handleCreateTask = async (event: React.FormEvent) => {
    event.preventDefault()

    if (!title.trim()) {
      setMessage("Task title is required")
      return
    }

    if (projectId === "") {
      setMessage("Project is required")
      return
    }

    try {
      await apiClient.post("/tasks", {
        title,
        description,
        project_id: projectId,
        status,
        priority,
        assigned_to: null,
      })

      setTitle("")
      setDescription("")
      setProjectId("")
      setStatus("todo")
      setPriority("medium")
      setMessage("")

      loadTasks()
    } catch {
      setMessage("Could not create task")
    }
  }

  const handleEditClick = (task: Task) => {
    setEditingTaskId(task.id)
    setEditTitle(task.title)
    setEditDescription(task.description ?? "")
    setEditStatus(task.status)
    setEditPriority(task.priority)
  }

  const handleCancelEdit = () => {
    setEditingTaskId(null)
    setEditTitle("")
    setEditDescription("")
    setEditStatus("todo")
    setEditPriority("medium")
  }

  const handleSaveEdit = async (taskId: number) => {
    if (!editTitle.trim()) {
      setMessage("Task title is required")
      return
    }

    try {
      await apiClient.put(`/tasks/${taskId}`, {
        title: editTitle,
        description: editDescription,
        status: editStatus,
        priority: editPriority,
      })

      setEditingTaskId(null)
      setEditTitle("")
      setEditDescription("")
      setEditStatus("todo")
      setEditPriority("medium")
      setMessage("")

      loadTasks()
    } catch {
      setMessage("Could not update task")
    }
  }

  const handleDeleteTask = async (taskId: number) => {
    try {
      await apiClient.delete(`/tasks/${taskId}`)
      setMessage("")
      loadTasks()
    } catch {
      setMessage("Could not delete task")
    }
  }

  const getStatusClass = (taskStatus: Task["status"]) => {
    if (taskStatus === "done") {
      return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
    }

    if (taskStatus === "in_progress") {
      return "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
    }

    return "bg-slate-100 text-slate-700 ring-1 ring-slate-200"
  }

  const getPriorityClass = (taskPriority: Task["priority"]) => {
    if (taskPriority === "high") {
      return "bg-red-50 text-red-700 ring-1 ring-red-200"
    }

    if (taskPriority === "low") {
      return "bg-blue-50 text-blue-700 ring-1 ring-blue-200"
    }

    return "bg-violet-50 text-violet-700 ring-1 ring-violet-200"
  }

  const getStatusLabel = (taskStatus: Task["status"]) => {
    if (taskStatus === "in_progress") {
      return "In progress"
    }

    if (taskStatus === "done") {
      return "Done"
    }

    return "Todo"
  }

  return (
    <div className="min-h-screen bg-slate-100 md:flex">
      <Navbar />

      <main className="flex-1 p-4 md:p-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <p className="text-sm font-medium text-slate-500">
              Workspace
            </p>

            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
              Tasks
            </h1>

            <p className="mt-2 text-slate-600">
              Create and manage tasks across your projects.
            </p>
          </div>

          <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-950">
              Create task
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Add a new task and assign it to one of your projects.
            </p>

            <form
              onSubmit={handleCreateTask}
              className="mt-6 grid gap-4 lg:grid-cols-2"
            >
              <input
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Task title"
                required
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              />

              <input
                type="text"
                value={description}
                onChange={(event) =>
                  setDescription(event.target.value)
                }
                placeholder="Description"
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              />

              <select
                value={projectId}
                onChange={(event) => {
                  const value = event.target.value
                  setProjectId(value === "" ? "" : Number(value))
                }}
                required
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              >
                <option value="">Select project</option>

                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>

              <select
                value={status}
                onChange={(event) =>
                  setStatus(
                    event.target.value as
                      | "todo"
                      | "in_progress"
                      | "done"
                  )
                }
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              >
                <option value="todo">Todo</option>
                <option value="in_progress">In progress</option>
                <option value="done">Done</option>
              </select>

              <select
                value={priority}
                onChange={(event) =>
                  setPriority(
                    event.target.value as
                      | "low"
                      | "medium"
                      | "high"
                  )
                }
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              >
                <option value="low">Low priority</option>
                <option value="medium">Medium priority</option>
                <option value="high">High priority</option>
              </select>

              <button
                type="submit"
                className="rounded-xl bg-slate-950 px-5 py-3 font-medium text-white transition hover:bg-slate-800"
              >
                Create task
              </button>
            </form>
          </div>

          {message && (
            <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {message}
            </div>
          )}

          {loading && (
            <p className="text-slate-600">
              Loading tasks...
            </p>
          )}

          {!loading && tasks.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-xl text-slate-600">
                ✓
              </div>

              <h2 className="mt-4 text-lg font-semibold text-slate-950">
                No tasks yet
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Create your first task using the form above.
              </p>
            </div>
          )}

          {!loading && tasks.length > 0 && (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  {editingTaskId === task.id ? (
                    <div className="space-y-4">
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(event) =>
                          setEditTitle(event.target.value)
                        }
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                      />

                      <textarea
                        value={editDescription}
                        onChange={(event) =>
                          setEditDescription(event.target.value)
                        }
                        rows={4}
                        className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                      />

                      <select
                        value={editStatus}
                        onChange={(event) =>
                          setEditStatus(
                            event.target.value as
                              | "todo"
                              | "in_progress"
                              | "done"
                          )
                        }
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none"
                      >
                        <option value="todo">Todo</option>
                        <option value="in_progress">
                          In progress
                        </option>
                        <option value="done">Done</option>
                      </select>

                      <select
                        value={editPriority}
                        onChange={(event) =>
                          setEditPriority(
                            event.target.value as
                              | "low"
                              | "medium"
                              | "high"
                          )
                        }
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none"
                      >
                        <option value="low">Low priority</option>
                        <option value="medium">
                          Medium priority
                        </option>
                        <option value="high">
                          High priority
                        </option>
                      </select>

                      <div className="flex gap-3 pt-1">
                        <button
                          onClick={() =>
                            handleSaveEdit(task.id)
                          }
                          className="rounded-xl bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
                        >
                          Save
                        </button>

                        <button
                          onClick={handleCancelEdit}
                          className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                          Task #{task.id}
                        </p>

                        <h2 className="mt-2 text-xl font-semibold text-slate-950">
                          {task.title}
                        </h2>

                        <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">
                          {task.description || "No description"}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(
                            task.status
                          )}`}
                        >
                          {getStatusLabel(task.status)}
                        </span>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getPriorityClass(
                            task.priority
                          )}`}
                        >
                          {task.priority} priority
                        </span>
                      </div>

                      <div className="mt-6 border-t border-slate-100 pt-5">
                        <div className="flex gap-3">
                          <button
                            onClick={() =>
                              handleEditClick(task)
                            }
                            className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() =>
                              handleDeleteTask(task.id)
                            }
                            className="rounded-xl border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default TasksPage