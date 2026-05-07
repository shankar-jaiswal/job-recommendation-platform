import { NavLink } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Card } from "../components/UI";

function DashboardLayout({ title, links, children }) {
  return (
    <div className="min-h-screen bg-soft">
      <Navbar />

      <div className="max-w-7xl mx-auto px-5 py-8 grid grid-cols-1 lg:grid-cols-5 gap-8">
        <aside className="lg:col-span-1">
          <Card className="sticky top-24">
            <h2 className="font-bold text-secondary mb-4">{title}</h2>

            <div className="space-y-2">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl font-semibold ${
                      isActive
                        ? "bg-primary text-white"
                        : "text-slate-600 hover:bg-slate-100"
                    }`
                  }
                >
                  {link.icon}
                  {link.label}
                </NavLink>
              ))}
            </div>
          </Card>
        </aside>

        <main className="lg:col-span-4">{children}</main>
      </div>
    </div>
  );
}

export default DashboardLayout;