import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FiSend } from "react-icons/fi";
import Navbar from "../components/Navbar";
import { Badge, Button, Card, Textarea } from "../components/UI";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function JobDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const [job, setJob] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [message, setMessage] = useState("");
  const [alreadyApplied, setAlreadyApplied] = useState(false);

  useEffect(() => {
    const fetchJobDetails = async () => {
      const res = await api.get(`/jobs/${id}`);
      setJob(res.data.job);
    };

    const checkAlreadyApplied = async () => {
      if (user?.role === "jobseeker") {
        try {
          const res = await api.get("/applications/my-applications");

          const applied = res.data.applications.some(
            (application) => application.job?._id === id
          );

          setAlreadyApplied(applied);
        } catch {
          console.log("Application check failed");
        }
      }
    };

    fetchJobDetails();
    checkAlreadyApplied();
  }, [id, user]);

  const apply = async () => {
    try {
      await api.post("/applications", {
        jobId: id,
        coverLetter,
      });

      setMessage("Application submitted successfully.");
      setAlreadyApplied(true);
    } catch (err) {
      setMessage(err.response?.data?.message || "Application failed.");
    }
  };

  if (!job) {
    return <div className="p-10">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-soft">
      <Navbar />

      <div className="max-w-4xl mx-auto px-5 py-10">
        <Card>
          <Badge status={job.status}>{job.status}</Badge>

          <h1 className="text-3xl font-bold mt-4">{job.title}</h1>
          <p className="text-slate-500 mt-1">{job.companyName}</p>

          <p className="text-slate-700 mt-6">{job.description}</p>

          <div className="flex flex-wrap gap-2 mt-5">
            {job.requiredSkills?.map((skill) => (
              <span
                key={skill}
                className="bg-blue-50 text-primary px-3 py-1 rounded-full text-sm font-semibold"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 text-slate-600">
            <p>Education: {job.education}</p>
            <p>Experience: {job.experienceRequired} year</p>
            <p>Location: {job.location}</p>
            <p>Salary: {job.salary}</p>
            <p>Job Type: {job.jobType}</p>
          </div>

          {user?.role === "jobseeker" && job.status === "approved" && (
            <div className="mt-8">
              {alreadyApplied ? (
                <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl font-semibold">
                  You already applied for this job.
                </div>
              ) : (
                <>
                  <Textarea
                    label="Cover Letter"
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    placeholder="Write short cover letter..."
                  />

                  <Button onClick={apply} className="mt-4 flex items-center gap-2">
                    <FiSend /> Apply Now
                  </Button>
                </>
              )}

              {message && (
                <p className="mt-4 font-semibold text-primary">{message}</p>
              )}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

export default JobDetails;