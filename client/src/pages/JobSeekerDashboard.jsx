import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { Card, PageTitle } from "../components/UI";
import { jobSeekerLinks } from "../utils/sidebarLinks";
import api from "../services/api";

function JobSeekerDashboard() {
  const [apps, setApps] = useState([]);
  const [recs, setRecs] = useState([]);

  useEffect(() => {
    api.get("/applications/my-applications").then((res) => {
      setApps(res.data.applications || []);
    });

    api
      .get("/recommendations")
      .then((res) => setRecs(res.data.recommendations || []))
      .catch(() => {});
  }, []);

  return (
    <DashboardLayout title="Job Seeker" links={jobSeekerLinks}>
      <PageTitle
        title="Job Seeker Dashboard"
        subtitle="Track your applications and recommended jobs."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <p className="text-slate-500">Applications</p>
          <h2 className="text-3xl font-bold">{apps.length}</h2>
        </Card>

        <Card>
          <p className="text-slate-500">Recommendations</p>
          <h2 className="text-3xl font-bold">{recs.length}</h2>
        </Card>

        <Card>
          <p className="text-slate-500">Profile</p>
          <h2 className="text-3xl font-bold">Active</h2>
        </Card>
      </div>

      <Card>
        <h2 className="text-xl font-bold mb-4">Top Recommendations</h2>

        <div className="space-y-4">
          {recs.slice(0, 3).map((item) => (
            <div
              key={item.job._id}
              className="border rounded-xl p-4 flex justify-between"
            >
              <div>
                <h3 className="font-bold">{item.job.title}</h3>
                <p className="text-slate-500">{item.job.companyName}</p>
              </div>

              <span className="font-bold text-primary">
                {item.matchScore}% match
              </span>
            </div>
          ))}
        </div>
      </Card>
    </DashboardLayout>
  );
}

export default JobSeekerDashboard;