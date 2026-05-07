import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import Navbar from "../components/Navbar";
import { Badge, Button, Card, PageTitle } from "../components/UI";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function Jobs() {
  const { user } = useAuth();

  const [jobs, setJobs] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    location: "",
    skill: "",
    jobType: "",
    minSalary: "",
    maxSalary: "",
  });

  const fetchJobs = async () => {
    const query = new URLSearchParams(
      Object.entries(filters).filter(([, value]) => value !== "")
    ).toString();

    const jobsRes = await api.get(`/jobs${query ? `?${query}` : ""}`);
    let approvedJobs = jobsRes.data.jobs || [];

    if (user?.role === "jobseeker") {
      try {
        const applicationsRes = await api.get("/applications/my-applications");

        const appliedJobIds = applicationsRes.data.applications.map(
          (application) => application.job?._id
        );

        approvedJobs = approvedJobs.filter(
          (job) => !appliedJobIds.includes(job._id)
        );
      } catch {
        console.log("Could not filter applied jobs");
      }
    }

    setJobs(approvedJobs);
  };

  useEffect(() => {
    fetchJobs();
  }, [user]);

  const submit = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  return (
    <div className="min-h-screen bg-soft">
      <Navbar />

      <div className="max-w-7xl mx-auto px-5 py-10">
        <PageTitle
          title="Browse Approved Jobs"
          subtitle="Applied jobs are hidden from job seekers automatically."
        />

        <Card className="mb-8">
          <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <input
              className="border rounded-xl px-4 py-3"
              placeholder="Search title/company"
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            />

            <input
              className="border rounded-xl px-4 py-3"
              placeholder="Location"
              value={filters.location}
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
            />

            <input
              className="border rounded-xl px-4 py-3"
              placeholder="Skill"
              value={filters.skill}
              onChange={(e) => setFilters({ ...filters, skill: e.target.value })}
            />

            <select
              className="border rounded-xl px-4 py-3"
              value={filters.jobType}
              onChange={(e) => setFilters({ ...filters, jobType: e.target.value })}
            >
              <option value="">Job Type</option>
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Internship</option>
              <option>Remote</option>
              <option>Contract</option>
            </select>

            <input
              className="border rounded-xl px-4 py-3"
              placeholder="Min Salary"
              value={filters.minSalary}
              onChange={(e) => setFilters({ ...filters, minSalary: e.target.value })}
            />

            <Button type="submit" className="flex items-center justify-center gap-2">
              <FiSearch /> Search
            </Button>
          </form>
        </Card>

        {jobs.length === 0 ? (
          <Card className="text-center">
            <h2 className="text-xl font-bold text-secondary">No available jobs found</h2>
            <p className="text-slate-500 mt-2">
              You may have already applied to all matching jobs, or no approved jobs are available right now.
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {jobs.map((job) => (
              <Card key={job._id}>
                <div className="flex justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold text-secondary">{job.title}</h2>
                    <p className="text-slate-500">{job.companyName}</p>
                  </div>

                  <Badge status={job.status}>{job.status}</Badge>
                </div>

                <p className="text-slate-600 mt-4">{job.description}</p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {job.requiredSkills?.map((skill) => (
                    <span key={skill} className="bg-blue-50 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm text-slate-600 mt-5">
                  <p>Location: {job.location}</p>
                  <p>Salary: {job.salary}</p>
                  <p>Type: {job.jobType}</p>
                  <p>Experience: {job.experienceRequired} year</p>
                </div>

                <Link to={`/jobs/${job._id}`} className="inline-block mt-5 text-primary font-bold">
                  View Details →
                </Link>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Jobs;