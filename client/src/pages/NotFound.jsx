import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function NotFound() {
  return (
    <div className="min-h-screen bg-soft">
      <Navbar />

      <div className="max-w-3xl mx-auto px-5 py-20 text-center">
        <h1 className="text-5xl font-bold text-secondary">404</h1>
        <p className="text-slate-500 mt-3">Page not found</p>

        <Link
          to="/"
          className="inline-block mt-6 bg-primary text-white px-6 py-3 rounded-xl font-semibold"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;