import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import { Badge, Card, PageTitle } from "../components/UI";
import { employerLinks } from "../utils/sidebarLinks";
import api from "../services/api";

function ApplicantsPage() {
  const { jobId } = useParams();
  const [applications, setApplications] = useState([]);

  const fetchApplicants = async () => {
    const res = await api.get(`/applications/job/${jobId}`);
    setApplications(res.data.applications || []);
  };

  useEffect(() => {
    fetchApplicants();
  }, [jobId]);

  const updateStatus = async (applicationId, status) => {
    await api.put(`/applications/${applicationId}/status`, { status });
    fetchApplicants();
  };

  return (
    <DashboardLayout title="Employer" links={employerLinks}>
      <PageTitle
        title="Applicants"
        subtitle="View applicants and update their application status."
      />

      {applications.length === 0 ? (
        <Card>
          <p className="text-slate-500">No applicants for this job yet.</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {applications.map((application) => (
            <Card key={application._id}>
              <div className="flex flex-wrap justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold">
                    {application.jobSeeker?.name}
                  </h2>
                  <p className="text-slate-500">
                    {application.jobSeeker?.email}
                  </p>
                  <p className="text-slate-600 mt-4">
                    {application.coverLetter || "No cover letter provided."}
                  </p>
                </div>

                <Badge status={application.status}>{application.status}</Badge>
              </div>

              <div className="flex flex-wrap gap-3 mt-5">
                {["pending", "shortlisted", "accepted", "rejected"].map(
                  (status) => (
                    <button
                      key={status}
                      onClick={() => updateStatus(application._id, status)}
                      className="bg-slate-100 px-4 py-2 rounded-xl font-semibold hover:bg-slate-200"
                    >
                      {status}
                    </button>
                  )
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}

export default ApplicantsPage;