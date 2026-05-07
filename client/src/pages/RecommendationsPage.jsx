import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import { Card, PageTitle } from "../components/UI";
import { jobSeekerLinks } from "../utils/sidebarLinks";
import api from "../services/api";

function RecommendationsPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get("/recommendations").then((res) => {
      setItems(res.data.recommendations || []);
    });
  }, []);

  return (
    <DashboardLayout title="Job Seeker" links={jobSeekerLinks}>
      <PageTitle title="Recommended Jobs" subtitle="Jobs matched with your profile." />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item) => (
          <Card key={item.job._id}>
            <div className="flex justify-between">
              <h2 className="text-xl font-bold">{item.job.title}</h2>
              <span className="text-primary font-bold">{item.matchScore}%</span>
            </div>

            <p className="text-slate-500">{item.job.companyName}</p>
            <p className="mt-4 text-slate-600">{item.job.description}</p>

            <p className="mt-4 text-sm font-semibold">
              Matched: {item.matchedSkills?.join(", ") || "N/A"}
            </p>

            <Link
              to={`/jobs/${item.job._id}`}
              className="text-primary font-bold mt-4 inline-block"
            >
              View Job →
            </Link>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}

export default RecommendationsPage;
