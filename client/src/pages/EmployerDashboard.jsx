import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { Card, PageTitle } from "../components/UI";
import { employerLinks } from "../utils/sidebarLinks";
import api from "../services/api";

function EmployerDashboard() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    api.get("/jobs/my-jobs").then((res) => {
      setJobs(res.data.jobs || []);
    });
  }, []);

  return (
    <DashboardLayout title="Employer" links={employerLinks}>
      <PageTitle title="Employer Dashboard" subtitle="Manage posted jobs and applicants." />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <p className="text-slate-500">Total Jobs</p>
          <h2 className="text-3xl font-bold">{jobs.length}</h2>
        </Card>

        <Card>
          <p className="text-slate-500">Approved</p>
          <h2 className="text-3xl font-bold">
            {jobs.filter((j) => j.status === "approved").length}
          </h2>
        </Card>

        <Card>
          <p className="text-slate-500">Pending</p>
          <h2 className="text-3xl font-bold">
            {jobs.filter((j) => j.status === "pending").length}
          </h2>
        </Card>
      </div>
    </DashboardLayout>
  );
}

export default EmployerDashboard;