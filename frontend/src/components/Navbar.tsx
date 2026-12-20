import { NavLink, useNavigate } from "react-router-dom"

function Navbar() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("access_token")
    navigate("/login")
  }

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
      isActive
        ? "bg-white/10 text-white shadow-sm"
        : "text-slate-400 hover:bg-white/5 hover:text-white"
    }`

  return (
    <aside className="w-full bg-slate-950 text-white md:min-h-screen md:w-64 md:shrink-0">
      <div className="flex h-full flex-col p-4 md:p-6">

        {/* Logo */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg font-bold text-slate-950">
              F
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight">
                FlowDesk
              </h1>

              <p className="hidden text-xs text-slate-500 md:block">
                Project Management
              </p>
            </div>
          </div>

          {/* Mobile logout */}
          <button
            onClick={handleLogout}
            className="rounded-lg border border-slate-800 px-3 py-2 text-sm text-slate-400 transition hover:bg-slate-900 hover:text-white md:hidden"
          >
            Logout
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-6 flex gap-2 overflow-x-auto md:mt-10 md:block md:space-y-2 md:overflow-visible">

          <NavLink
            to="/dashboard"
            className={linkClass}
          >
            <span className="text-lg">⌂</span>
            Dashboard
          </NavLink>

          <NavLink
            to="/projects"
            className={linkClass}
          >
            <span className="text-lg">□</span>
            Projects
          </NavLink>

          <NavLink
            to="/tasks"
            className={linkClass}
          >
            <span className="text-lg">✓</span>
            Tasks
          </NavLink>

        </nav>

        {/* Desktop logout */}
        <div className="mt-auto hidden pt-10 md:block">
          <div className="mb-4 border-t border-slate-800" />

          <button
            onClick={handleLogout}
            className="w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-400 transition hover:bg-white/5 hover:text-white"
          >
            Sign out
          </button>
        </div>

      </div>
    </aside>
  )
}

export default Navbar