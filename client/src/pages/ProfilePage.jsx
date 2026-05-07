import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { Button, Card, Input, PageTitle, Select, Textarea } from "../components/UI";
import { jobSeekerLinks } from "../utils/sidebarLinks";
import api from "../services/api";

function ProfilePage() {
  const [form, setForm] = useState({
    skills: "",
    education: "Bachelor",
    experience: 0,
    preferredLocation: "",
    expectedSalary: "",
    preferredJobType: "Full-time",
    bio: "",
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    api
      .get("/jobseeker-profile/me")
      .then((res) => {
        const p = res.data.profile;

        setForm({
          skills: p.skills?.join(", ") || "",
          education: p.education || "",
          experience: p.experience || 0,
          preferredLocation: p.preferredLocation || "",
          expectedSalary: p.expectedSalary || "",
          preferredJobType: p.preferredJobType || "Full-time",
          bio: p.bio || "",
        });
      })
      .catch(() => {});
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    await api.post("/jobseeker-profile", {
      ...form,
      skills: form.skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      experience: Number(form.experience),
      expectedSalary: Number(form.expectedSalary),
    });

    setMessage("Profile saved successfully.");
  };

  return (
    <DashboardLayout title="Job Seeker" links={jobSeekerLinks}>
      <PageTitle
        title="My Profile"
        subtitle="This profile is used for job recommendations."
      />

      <Card>
        {message && (
          <div className="bg-green-50 text-green-700 p-3 rounded-xl mb-4">
            {message}
          </div>
        )}

        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Skills comma separated"
            value={form.skills}
            onChange={(e) => setForm({ ...form, skills: e.target.value })}
          />

          <Input
            label="Education"
            value={form.education}
            onChange={(e) => setForm({ ...form, education: e.target.value })}
          />

          <Input
            label="Experience"
            type="number"
            value={form.experience}
            onChange={(e) => setForm({ ...form, experience: e.target.value })}
          />

          <Input
            label="Preferred Location"
            value={form.preferredLocation}
            onChange={(e) =>
              setForm({ ...form, preferredLocation: e.target.value })
            }
          />

          <Input
            label="Expected Salary"
            type="number"
            value={form.expectedSalary}
            onChange={(e) =>
              setForm({ ...form, expectedSalary: e.target.value })
            }
          />

          <Select
            label="Preferred Job Type"
            value={form.preferredJobType}
            onChange={(e) =>
              setForm({ ...form, preferredJobType: e.target.value })
            }
          >
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Internship</option>
            <option>Remote</option>
            <option>Contract</option>
          </Select>

          <div className="md:col-span-2">
            <Textarea
              label="Bio"
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
            />
          </div>

          <Button type="submit">Save Profile</Button>
        </form>
      </Card>
    </DashboardLayout>
  );
}

export default ProfilePage;