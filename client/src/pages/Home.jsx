import { Link } from "react-router-dom";
import { FiUser, FiBriefcase, FiBarChart2 } from "react-icons/fi";
import Navbar from "../components/Navbar";
import { Card } from "../components/UI";

function Home() {
  return (
    <div className="min-h-screen bg-soft">
      <Navbar />

      <section className="max-w-7xl mx-auto px-5 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="bg-blue-100 text-primary font-bold px-4 py-2 rounded-full text-sm">
            Intelligent Job Recommendation Platform
          </span>

          <h1 className="text-5xl font-extrabold text-secondary mt-6 leading-tight">
            Find jobs that match your skills, experience, and career goals.
          </h1>

          <p className="text-slate-600 text-lg mt-6">
            A professional MERN stack platform for job seekers, employers, and administrators with smart matching, applicant tracking, and notifications.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <Link to="/jobs" className="bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700">
              Browse Jobs
            </Link>

            <Link to="/register" className="bg-white border border-slate-200 px-6 py-3 rounded-xl font-bold hover:bg-slate-50">
              Create Account
            </Link>
          </div>
        </div>

        <Card className="p-8 bg-gradient-to-br from-primary to-accent text-white">
          <h2 className="text-3xl font-bold mb-6">Smart Platform Features</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "JWT Authentication",
              "Job Recommendations",
              "Employer Dashboard",
              "Admin Approval",
              "Applicant Tracking",
              "Notifications",
            ].map((item) => (
              <div key={item} className="bg-white/15 rounded-xl p-4 font-semibold">
                {item}
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="max-w-7xl mx-auto px-5 pb-20 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <FiUser className="text-primary text-3xl mb-4" />
          <h3 className="font-bold text-xl mb-2">For Job Seekers</h3>
          <p className="text-slate-600">
            Create your profile, apply for jobs, and get personalized recommendations.
          </p>
        </Card>

        <Card>
          <FiBriefcase className="text-primary text-3xl mb-4" />
          <h3 className="font-bold text-xl mb-2">For Employers</h3>
          <p className="text-slate-600">
            Post jobs, manage applicants, and update application status.
          </p>
        </Card>

        <Card>
          <FiBarChart2 className="text-primary text-3xl mb-4" />
          <h3 className="font-bold text-xl mb-2">For Admins</h3>
          <p className="text-slate-600">
            Approve jobs, monitor users, and view platform statistics.
          </p>
        </Card>
      </section>
    </div>
  );
}

export default Home;