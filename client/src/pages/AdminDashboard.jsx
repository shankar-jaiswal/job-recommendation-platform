import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { Card, PageTitle } from "../components/UI";
import { adminLinks } from "../utils/sidebarLinks";
import api from "../services/api";

function StatCard({ label, value }) {
  return (
    <Card>
      <p className="text-slate-500">{label}</p>
      <h2 className="text-3xl font-bold text-secondary mt-2">{value}</h2>
    </Card>
  );
}

function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/admin/stats").then((res) => {
      setStats(res.data.stats);
    });
  }, []);

  if (!stats) {
    return (
      <DashboardLayout title="Admin" links={adminLinks}>
        <p>Loading...</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Admin" links={adminLinks}>
      <PageTitle
        title="Admin Dashboard"
        subtitle="Monitor users, jobs, and applications."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard label="Total Users" value={stats.users.totalUsers} />
        <StatCard label="Job Seekers" value={stats.users.totalJobSeekers} />
        <StatCard label="Employers" value={stats.users.totalEmployers} />

        <StatCard label="Total Jobs" value={stats.jobs.totalJobs} />
        <StatCard label="Pending Jobs" value={stats.jobs.pendingJobs} />
        <StatCard label="Approved Jobs" value={stats.jobs.approvedJobs} />

        <StatCard label="Rejected Jobs" value={stats.jobs.rejectedJobs} />
        <StatCard
          label="Total Applications"
          value={stats.applications.totalApplications}
        />
        <StatCard
          label="Shortlisted Applications"
          value={stats.applications.shortlistedApplications}
        />
      </div>
    </DashboardLayout>
  );
}

export default AdminDashboard;