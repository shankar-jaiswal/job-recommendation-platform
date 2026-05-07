import { useEffect, useState } from "react";
import { FiCheckCircle, FiXCircle } from "react-icons/fi";
import DashboardLayout from "../layouts/DashboardLayout";
import { Badge, Card, PageTitle } from "../components/UI";
import { adminLinks } from "../utils/sidebarLinks";
import api from "../services/api";

function AdminJobsPage() {
  const [jobs, setJobs] = useState([]);

  const fetchJobs = async () => {
    const res = await api.get("/jobs/admin/all");
    setJobs(res.data.jobs || []);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const approveJob = async (id) => {
    await api.put(`/jobs/${id}/approve`);
    fetchJobs();
  };

  const rejectJob = async (id) => {
    await api.put(`/jobs/${id}/reject`);
    fetchJobs();
  };

  return (
    <DashboardLayout title="Admin" links={adminLinks}>
      <PageTitle
        title="Manage Jobs"
        subtitle="Approve or reject employer job posts."
      />

      <div className="space-y-4">
        {jobs.map((job) => (
          <Card key={job._id}>
            <div className="flex flex-wrap justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">{job.title}</h2>
                <p className="text-slate-500">
                  {job.companyName} • {job.employer?.email}
                </p>
              </div>

              <Badge status={job.status}>{job.status}</Badge>
            </div>

            <p className="text-slate-600 mt-4">{job.description}</p>

            <div className="flex flex-wrap gap-3 mt-5">
              <button
                onClick={() => approveJob(job._id)}
                className="bg-green-50 text-green-700 px-4 py-2 rounded-xl font-bold flex items-center gap-2"
              >
                <FiCheckCircle /> Approve
              </button>

              <button
                onClick={() => rejectJob(job._id)}
                className="bg-red-50 text-red-700 px-4 py-2 rounded-xl font-bold flex items-center gap-2"
              >
                <FiXCircle /> Reject
              </button>
            </div>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}

export default AdminJobsPage;
