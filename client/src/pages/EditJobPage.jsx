import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import { Button, Card, Input, PageTitle, Select, Textarea } from "../components/UI";
import { employerLinks } from "../utils/sidebarLinks";
import api from "../services/api";

function EditJobPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/jobs/${id}`)
      .then((res) => {
        const job = res.data.job;

        setForm({
          title: job.title,
          companyName: job.companyName,
          description: job.description,
          requiredSkills: job.requiredSkills?.join(", ") || "",
          education: job.education,
          experienceRequired: job.experienceRequired,
          location: job.location,
          salary: job.salary,
          jobType: job.jobType,
        });
      })
      .catch(() => setError("Failed to load job details"));
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/jobs/${id}`, {
        ...form,
        requiredSkills: form.requiredSkills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
        experienceRequired: Number(form.experienceRequired),
        salary: Number(form.salary),
      });

      navigate("/employer/jobs");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update job");
    }
  };

  if (!form) {
    return (
      <DashboardLayout title="Employer" links={employerLinks}>
        <p>Loading...</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Employer" links={employerLinks}>
      <PageTitle title="Edit Job" subtitle="Update your job post information." />

      <Card>
        {error && (
          <div className="bg-red-50 text-red-700 p-3 rounded-xl mb-4">
            {error}
          </div>
        )}

        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Job Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />

          <Input
            label="Company Name"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            required
          />

          <Input
            label="Required Skills comma separated"
            value={form.requiredSkills}
            onChange={(e) => setForm({ ...form, requiredSkills: e.target.value })}
            required
          />

          <Input
            label="Education"
            value={form.education}
            onChange={(e) => setForm({ ...form, education: e.target.value })}
            required
          />

          <Input
            label="Experience Required"
            type="number"
            value={form.experienceRequired}
            onChange={(e) =>
              setForm({ ...form, experienceRequired: e.target.value })
            }
            required
          />

          <Input
            label="Location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            required
          />

          <Input
            label="Salary"
            type="number"
            value={form.salary}
            onChange={(e) => setForm({ ...form, salary: e.target.value })}
            required
          />

          <Select
            label="Job Type"
            value={form.jobType}
            onChange={(e) => setForm({ ...form, jobType: e.target.value })}
          >
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Internship</option>
            <option>Remote</option>
            <option>Contract</option>
          </Select>

          <div className="md:col-span-2">
            <Textarea
              label="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
          </div>

          <Button type="submit">Update Job</Button>
        </form>
      </Card>
    </DashboardLayout>
  );
}

export default EditJobPage;