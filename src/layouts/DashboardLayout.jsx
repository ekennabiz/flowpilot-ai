import { useState } from "react";

import Sidebar from "../components/Sidebar";

function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed lg:static z-50 top-0 left-0 h-full
          transform transition-transform duration-300
          ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Mobile Top Bar */}
        <div className="lg:hidden bg-white p-4 shadow-sm flex items-center justify-between">
          <button
            onClick={() =>
              setSidebarOpen(!sidebarOpen)
            }
            className="bg-slate-900 text-white px-4 py-2 rounded-lg"
          >
            Menu
          </button>

          <h1 className="font-bold text-slate-800">
            FlowPilot AI
          </h1>
        </div>

        {children}
      </div>
    </div>
  );
}

export default DashboardLayout;