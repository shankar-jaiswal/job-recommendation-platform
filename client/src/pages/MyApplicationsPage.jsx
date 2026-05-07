import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { Badge, Card, PageTitle } from "../components/UI";
import { jobSeekerLinks } from "../utils/sidebarLinks";
import api from "../services/api";

function MyApplicationsPage() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    api.get("/applications/my-applications").then((res) => {
      setApps(res.data.applications || []);
    });
  }, []);

  return (
    <DashboardLayout title="Job Seeker" links={jobSeekerLinks}>
      <PageTitle title="My Applications" subtitle="Track your application status." />

      <div className="space-y-4">
        {apps.map((app) => (
          <Card key={app._id} className="flex justify-between">
            <div>
              <h2 className="font-bold">{app.job?.title}</h2>
              <p className="text-slate-500">{app.job?.companyName}</p>
            </div>

            <Badge status={app.status}>{app.status}</Badge>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}

export default MyApplicationsPage;