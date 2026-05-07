import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";

import JobSeekerDashboard from "./pages/JobSeekerDashboard";
import ProfilePage from "./pages/ProfilePage";
import RecommendationsPage from "./pages/RecommendationsPage";
import MyApplicationsPage from "./pages/MyApplicationsPage";
import NotificationsPage from "./pages/NotificationsPage";

import EmployerDashboard from "./pages/EmployerDashboard";
import PostJobPage from "./pages/PostJobPage";
import ManageJobsPage from "./pages/ManageJobsPage";
import EditJobPage from "./pages/EditJobPage";
import ApplicantsPage from "./pages/ApplicantsPage";

import AdminDashboard from "./pages/AdminDashboard";
import AdminJobsPage from "./pages/AdminJobsPage";

import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/jobs" element={<Jobs />} />
      <Route path="/jobs/:id" element={<JobDetails />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Job Seeker Pages */}
      <Route
        path="/jobseeker/dashboard"
        element={
          <ProtectedRoute roles={["jobseeker"]}>
            <JobSeekerDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/jobseeker/profile"
        element={
          <ProtectedRoute roles={["jobseeker"]}>
            <ProfilePage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/jobseeker/recommendations"
        element={
          <ProtectedRoute roles={["jobseeker"]}>
            <RecommendationsPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/jobseeker/applications"
        element={
          <ProtectedRoute roles={["jobseeker"]}>
            <MyApplicationsPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/jobseeker/notifications"
        element={
          <ProtectedRoute roles={["jobseeker"]}>
            <NotificationsPage role="jobseeker" />
          </ProtectedRoute>
        }
      />

      {/* Employer Pages */}
      <Route
        path="/employer/dashboard"
        element={
          <ProtectedRoute roles={["employer"]}>
            <EmployerDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/employer/post-job"
        element={
          <ProtectedRoute roles={["employer"]}>
            <PostJobPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/employer/jobs"
        element={
          <ProtectedRoute roles={["employer"]}>
            <ManageJobsPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/employer/jobs/:id/edit"
        element={
          <ProtectedRoute roles={["employer"]}>
            <EditJobPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/employer/jobs/:jobId/applicants"
        element={
          <ProtectedRoute roles={["employer"]}>
            <ApplicantsPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/employer/notifications"
        element={
          <ProtectedRoute roles={["employer"]}>
            <NotificationsPage role="employer" />
          </ProtectedRoute>
        }
      />

      {/* Admin Pages */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute roles={["admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/jobs"
        element={
          <ProtectedRoute roles={["admin"]}>
            <AdminJobsPage />
          </ProtectedRoute>
        }
      />

      {/* Not Found */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;