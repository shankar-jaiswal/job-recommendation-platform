import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import DashboardLayout from "../layouts/DashboardLayout";
import { Badge, Card, PageTitle } from "../components/UI";
import { employerLinks } from "../utils/sidebarLinks";
import api from "../services/api";

function ManageJobsPage() {
  const [jobs, setJobs] = useState([]);

  const fetchJobs = async () => {
    const res = await api.get("/jobs/my-jobs");
    setJobs(res.data.jobs || []);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const deleteJob = async (id) => {
    if (!confirm("Delete this job?")) return;

    await api.delete(`/jobs/${id}`);
    fetchJobs();
  };

  return (
    <DashboardLayout title="Employer" links={employerLinks}>
      <PageTitle title="Manage Jobs" subtitle="View, edit, delete, and check applicants." />

      <div className="space-y-4">
        {jobs.map((job) => (
          <Card key={job._id}>
            <div className="flex flex-wrap justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">{job.title}</h2>
                <p className="text-slate-500">{job.companyName}</p>
              </div>

              <Badge status={job.status}>{job.status}</Badge>
            </div>

            <div className="flex flex-wrap gap-3 mt-5">
              <Link
                className="bg-slate-100 px-4 py-2 rounded-xl font-semibold"
                to={`/employer/jobs/${job._id}/applicants`}
              >
                Applicants
              </Link>

              <Link
                className="bg-blue-50 text-primary px-4 py-2 rounded-xl font-semibold"
                to={`/employer/jobs/${job._id}/edit`}
              >
                <FiEdit className="inline" /> Edit
              </Link>

              <button
                className="bg-red-50 text-red-700 px-4 py-2 rounded-xl font-semibold"
                onClick={() => deleteJob(job._id)}
              >
                <FiTrash2 className="inline" /> Delete
              </button>
            </div>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}

export default ManageJobsPage;