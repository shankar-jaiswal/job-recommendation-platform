import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { Badge, Button, Card, PageTitle } from "../components/UI";
import { employerLinks, jobSeekerLinks } from "../utils/sidebarLinks";
import api from "../services/api";

function NotificationsPage({ role }) {
  const links = role === "employer" ? employerLinks : jobSeekerLinks;
  const title = role === "employer" ? "Employer" : "Job Seeker";

  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {
    const res = await api.get("/notifications");
    setNotifications(res.data.notifications || []);
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markRead = async (id) => {
    await api.put(`/notifications/${id}/read`);
    fetchNotifications();
  };

  return (
    <DashboardLayout title={title} links={links}>
      <PageTitle title="Notifications" subtitle="View recent platform updates." />

      <div className="space-y-4">
        {notifications.map((n) => (
          <Card key={n._id} className="flex justify-between gap-4">
            <div>
              <p className="font-semibold">{n.message}</p>
              <p className="text-sm text-slate-500">
                {new Date(n.createdAt).toLocaleString()}
              </p>
            </div>

            {!n.isRead ? (
              <Button onClick={() => markRead(n._id)} className="py-2 px-4">
                Mark Read
              </Button>
            ) : (
              <Badge status="approved">Read</Badge>
            )}
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}

export default NotificationsPage;