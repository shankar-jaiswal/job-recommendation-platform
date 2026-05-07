import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Button, Card, Input, PageTitle, Select } from "../components/UI";
import api from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "jobseeker",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      await api.post("/auth/register", form);
      setMessage("Registration successful. Please login.");
      setTimeout(() => navigate("/login"), 900);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-soft">
      <Navbar />

      <div className="max-w-md mx-auto px-5 py-16">
        <Card>
          <PageTitle title="Register" subtitle="Create your account" />

          {message && <div className="bg-green-50 text-green-700 p-3 rounded-xl mb-4">{message}</div>}
          {error && <div className="bg-red-50 text-red-700 p-3 rounded-xl mb-4">{error}</div>}

          <form onSubmit={submit} className="space-y-4">
            <Input
              label="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />

            <Input
              label="Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />

            <Input
              label="Password"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />

            <Select
              label="Role"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              <option value="jobseeker">Job Seeker</option>
              <option value="employer">Employer</option>
            </Select>

            <Button type="submit" className="w-full">
              Create Account
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}

export default Register;