import { useEffect, useState } from "react"
import apiClient from "../api/client"
import type { Project } from "../types/project"
import Navbar from "../components/Navbar"

function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(true)

  const [editingProjectId, setEditingProjectId] =
    useState<number | null>(null)
  const [editName, setEditName] = useState("")
  const [editDescription, setEditDescription] = useState("")

  const loadProjects = async () => {
    try {
      setLoading(true)

      const response = await apiClient.get("/projects")

      setProjects(response.data)
      setMessage("")
    } catch {
      setMessage("Could not load projects")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadProjects()
  }, [])

  const handleCreateProject = async (
    event: React.FormEvent
  ) => {
    event.preventDefault()

    if (!name.trim()) {
      setMessage("Project name is required")
      return
    }

    try {
      await apiClient.post("/projects", {
        name,
        description,
      })

      setName("")
      setDescription("")
      setMessage("")

      loadProjects()
    } catch {
      setMessage("Could not create project")
    }
  }

  const handleEditClick = (project: Project) => {
    setEditingProjectId(project.id)
    setEditName(project.name)
    setEditDescription(project.description ?? "")
  }

  const handleCancelEdit = () => {
    setEditingProjectId(null)
    setEditName("")
    setEditDescription("")
  }

  const handleSaveEdit = async (projectId: number) => {
    if (!editName.trim()) {
      setMessage("Project name is required")
      return
    }

    try {
      await apiClient.put(`/projects/${projectId}`, {
        name: editName,
        description: editDescription,
      })

      setEditingProjectId(null)
      setEditName("")
      setEditDescription("")
      setMessage("")

      loadProjects()
    } catch {
      setMessage("Could not update project")
    }
  }

  const handleDeleteProject = async (
    projectId: number,
    projectName: string
  ) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${projectName}"?`
    )

    if (!confirmed) {
      return
    }

    try {
      await apiClient.delete(`/projects/${projectId}`)

      setMessage("")
      loadProjects()
    } catch {
      setMessage(
        "Could not delete project. Make sure it has no tasks."
      )
    }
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
              Projects
            </h1>

            <p className="mt-2 text-slate-600">
              Organize your work into projects and manage them
              from one place.
            </p>
          </div>

          <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div>
              <h2 className="text-xl font-semibold text-slate-950">
                Create project
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Start a new project and add tasks to it later.
              </p>
            </div>

            <form
              onSubmit={handleCreateProject}
              className="mt-6 grid gap-4 lg:grid-cols-[1fr_2fr_auto]"
            >
              <input
                type="text"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
                placeholder="Project name"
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

              <button
                type="submit"
                className="rounded-xl bg-slate-950 px-5 py-3 font-medium text-white transition hover:bg-slate-800"
              >
                Create project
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
              Loading projects...
            </p>
          )}

          {!loading && projects.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-lg font-bold text-slate-600">
                P
              </div>

              <h2 className="mt-4 text-lg font-semibold text-slate-950">
                No projects yet
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Create your first project using the form above.
              </p>
            </div>
          )}

          {!loading && projects.length > 0 && (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  {editingProjectId === project.id ? (
                    <div className="space-y-4">
                      <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                          Project name
                        </label>

                        <input
                          type="text"
                          value={editName}
                          onChange={(event) =>
                            setEditName(event.target.value)
                          }
                          className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                          Description
                        </label>

                        <textarea
                          value={editDescription}
                          onChange={(event) =>
                            setEditDescription(
                              event.target.value
                            )
                          }
                          rows={4}
                          className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                        />
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={() =>
                            handleSaveEdit(project.id)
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
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                            Project #{project.id}
                          </p>

                          <h2 className="mt-2 text-xl font-semibold text-slate-950">
                            {project.name}
                          </h2>
                        </div>

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-sm font-bold text-slate-700">
                          P
                        </div>
                      </div>

                      <p className="mt-4 min-h-12 text-sm leading-6 text-slate-600">
                        {project.description ||
                          "No description"}
                      </p>

                      <div className="mt-6 border-t border-slate-100 pt-5">
                        <div className="flex gap-3">
                          <button
                            onClick={() =>
                              handleEditClick(project)
                            }
                            className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() =>
                              handleDeleteProject(
                                project.id,
                                project.name
                              )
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

export default ProjectsPage