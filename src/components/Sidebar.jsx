import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-slate-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-10">
        FlowPilot AI
      </h1>

      <nav className="space-y-4">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `block p-3 rounded-lg transition ${
              isActive
                ? "bg-slate-800"
                : "hover:bg-slate-800"
            }`
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/projects"
          className={({ isActive }) =>
            `block p-3 rounded-lg transition ${
              isActive
                ? "bg-slate-800"
                : "hover:bg-slate-800"
            }`
          }
        >
          Projects
        </NavLink>

        <NavLink
          to="/clients"
          className={({ isActive }) =>
            `block p-3 rounded-lg transition ${
              isActive
                ? "bg-slate-800"
                : "hover:bg-slate-800"
            }`
          }
        >
          Clients
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `block p-3 rounded-lg transition ${
              isActive
                ? "bg-slate-800"
                : "hover:bg-slate-800"
            }`
          }
        >
          Settings
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;