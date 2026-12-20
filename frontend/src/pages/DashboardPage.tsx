import { useEffect, useState } from "react"
import apiClient from "../api/client"
import type { User } from "../types/user"
import type { Project } from "../types/project"
import type { Task } from "../types/task"
import Navbar from "../components/Navbar"

function DashboardPage() {
  const [user, setUser] = useState<User | null>(null)
  const [projects, setProjects] = useState<Project[]>([])
  const [tasks, setTasks] = useState<Task[]>([])
  const [message, setMessage] = useState("Loading dashboard...")

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [userResponse, projectsResponse, tasksResponse] =
          await Promise.all([
            apiClient.get("/users/me"),
            apiClient.get("/projects"),
            apiClient.get("/tasks"),
          ])

        setUser(userResponse.data)
        setProjects(projectsResponse.data)
        setTasks(tasksResponse.data)
        setMessage("")
      } catch {
        setMessage("Could not load dashboard")
      }
    }

    loadDashboard()
  }, [])

  const todoTasks = tasks.filter(
    (task) => task.status === "todo"
  ).length

  const inProgressTasks = tasks.filter(
    (task) => task.status === "in_progress"
  ).length

  const completedTasks = tasks.filter(
    (task) => task.status === "done"
  ).length

  return (
    <div className="min-h-screen bg-slate-100 md:flex">
      <Navbar />

      <main className="flex-1 p-4 md:p-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <p className="text-sm font-medium text-slate-500">
              Overview
            </p>

            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
              Dashboard
            </h1>

            {user && (
              <p className="mt-2 text-slate-600">
                Welcome back,{" "}
                <span className="font-medium text-slate-800">
                  {user.name}
                </span>
              </p>
            )}
          </div>

          {message && (
            <div className="mb-6 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600 shadow-sm">
              {message}
            </div>
          )}

          {!message && (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        Total Projects
                      </p>

                      <p className="mt-4 text-3xl font-bold text-slate-950">
                        {projects.length}
                      </p>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-lg font-semibold text-slate-700">
                      P
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-slate-400">
                    Active projects in your workspace
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        Total Tasks
                      </p>

                      <p className="mt-4 text-3xl font-bold text-slate-950">
                        {tasks.length}
                      </p>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-lg font-semibold text-slate-700">
                      T
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-slate-400">
                    All tasks across your projects
                  </p>
                </div>

                <div className="rounded-2xl border border-amber-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        In Progress
                      </p>

                      <p className="mt-4 text-3xl font-bold text-slate-950">
                        {inProgressTasks}
                      </p>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-lg font-semibold text-amber-700">
                      →
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-slate-400">
                    Tasks currently being worked on
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        Completed
                      </p>

                      <p className="mt-4 text-3xl font-bold text-slate-950">
                        {completedTasks}
                      </p>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-lg font-semibold text-emerald-700">
                      ✓
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-slate-400">
                    Successfully completed tasks
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-6 lg:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-semibold text-slate-950">
                        Task overview
                      </h2>

                      <p className="mt-1 text-sm text-slate-500">
                        Current task distribution
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-5">
                    <div>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="font-medium text-slate-700">
                          Todo
                        </span>

                        <span className="text-slate-500">
                          {todoTasks}
                        </span>
                      </div>

                      <div className="h-2 rounded-full bg-slate-100">
                        <div
                          className="h-2 rounded-full bg-slate-400"
                          style={{
                            width:
                              tasks.length > 0
                                ? `${(todoTasks / tasks.length) * 100}%`
                                : "0%",
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="font-medium text-slate-700">
                          In progress
                        </span>

                        <span className="text-slate-500">
                          {inProgressTasks}
                        </span>
                      </div>

                      <div className="h-2 rounded-full bg-slate-100">
                        <div
                          className="h-2 rounded-full bg-amber-400"
                          style={{
                            width:
                              tasks.length > 0
                                ? `${(inProgressTasks / tasks.length) * 100}%`
                                : "0%",
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="font-medium text-slate-700">
                          Completed
                        </span>

                        <span className="text-slate-500">
                          {completedTasks}
                        </span>
                      </div>

                      <div className="h-2 rounded-full bg-slate-100">
                        <div
                          className="h-2 rounded-full bg-emerald-500"
                          style={{
                            width:
                              tasks.length > 0
                                ? `${(completedTasks / tasks.length) * 100}%`
                                : "0%",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {user && (
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-semibold text-slate-950">
                      Account
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Signed-in user
                    </p>

                    <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-lg font-bold text-white">
                      {user.name.charAt(0).toUpperCase()}
                    </div>

                    <div className="mt-5">
                      <p className="text-sm text-slate-500">
                        Name
                      </p>

                      <p className="mt-1 font-medium text-slate-900">
                        {user.name}
                      </p>
                    </div>

                    <div className="mt-4">
                      <p className="text-sm text-slate-500">
                        Email
                      </p>

                      <p className="mt-1 break-all font-medium text-slate-900">
                        {user.email}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export default DashboardPage