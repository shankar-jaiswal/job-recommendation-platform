import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Button, Card, Input, PageTitle } from "../components/UI";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { roleHome } from "../utils/helpers";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await api.post("/auth/login", form);
      login(res.data.user, res.data.token);
      navigate(roleHome(res.data.user.role));
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-soft">
      <Navbar />

      <div className="max-w-md mx-auto px-5 py-16">
        <Card>
          <PageTitle title="Login" subtitle="Access your dashboard" />

          {error && <div className="bg-red-50 text-red-700 p-3 rounded-xl mb-4">{error}</div>}

          <form onSubmit={submit} className="space-y-4">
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

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Logging in..." : "Login"}
            </Button>
          </form>

          <p className="text-center text-slate-500 mt-5">
            No account?{" "}
            <Link to="/register" className="text-primary font-bold">
              Register
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}

export default Login;