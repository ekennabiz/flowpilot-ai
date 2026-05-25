import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";

function Dashboard() {
  return (
    <main className="flex-1 p-8 overflow-auto">
      <Navbar />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard
          title="Revenue"
          value="$24,500"
        />

        <DashboardCard
          title="Projects"
          value="18"
        />

        <DashboardCard
          title="Clients"
          value="42"
        />
      </div>
    </main>
  );
}

export default Dashboard;