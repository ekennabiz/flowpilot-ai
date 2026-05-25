import { Routes, Route } from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Clients from "./pages/Clients";
import Settings from "./pages/Settings";

function App() {
  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />

        <Route
          path="/projects"
          element={<Projects />}
        />

        <Route
          path="/clients"
          element={<Clients />}
        />

        <Route
          path="/settings"
          element={<Settings />}
        />
      </Routes>
    </DashboardLayout>
  );
}

export default App;