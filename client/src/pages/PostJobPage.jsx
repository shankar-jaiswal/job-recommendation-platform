import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import { Button, Card, Input, PageTitle, Select, Textarea } from "../components/UI";
import { employerLinks } from "../utils/sidebarLinks";
import api from "../services/api";

function PostJobPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    companyName: "",
    description: "",
    requiredSkills: "",
    education: "Bachelor",
    experienceRequired: 1,
    location: "",
    salary: "",
    jobType: "Full-time",
  });

  const submit = async (e) => {
    e.preventDefault();

    await api.post("/jobs", {
      ...form,
      requiredSkills: form.requiredSkills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      experienceRequired: Number(form.experienceRequired),
      salary: Number(form.salary),
    });

    navigate("/employer/jobs");
  };

  return (
    <DashboardLayout title="Employer" links={employerLinks}>
      <PageTitle title="Post New Job" subtitle="Jobs will be pending until admin approval." />

      <Card>
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Job Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <Input label="Company Name" value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} required />
          <Input label="Required Skills comma separated" value={form.requiredSkills} onChange={(e) => setForm({ ...form, requiredSkills: e.target.value })} required />
          <Input label="Education" value={form.education} onChange={(e) => setForm({ ...form, education: e.target.value })} required />
          <Input label="Experience Required" type="number" value={form.experienceRequired} onChange={(e) => setForm({ ...form, experienceRequired: e.target.value })} required />
          <Input label="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required />
          <Input label="Salary" type="number" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} required />

          <Select label="Job Type" value={form.jobType} onChange={(e) => setForm({ ...form, jobType: e.target.value })}>
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Internship</option>
            <option>Remote</option>
            <option>Contract</option>
          </Select>

          <div className="md:col-span-2">
            <Textarea label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          </div>

          <Button type="submit">Post Job</Button>
        </form>
      </Card>
    </DashboardLayout>
  );
}

export default PostJobPage;