export function Badge({ children, status }) {
  const statusClass = (status) => {
    if (
      status === "approved" ||
      status === "accepted" ||
      status === "shortlisted"
    ) {
      return "bg-green-100 text-green-700";
    }

    if (status === "rejected") {
      return "bg-red-100 text-red-700";
    }

    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${statusClass(
        status
      )}`}
    >
      {children}
    </span>
  );
}

export function Button({ children, type = "button", className = "", ...props }) {
  return (
    <button
      type={type}
      className={`bg-primary text-white px-5 py-3 rounded-xl font-semibold hover:bg-blue-700 transition disabled:opacity-60 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Card({ children, className = "" }) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-sm border border-slate-100 p-6 ${className}`}
    >
      {children}
    </div>
  );
}

export function Input({ label, ...props }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <input
        className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 focus:border-primary"
        {...props}
      />
    </label>
  );
}

export function Textarea({ label, ...props }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <textarea
        className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 focus:border-primary min-h-28"
        {...props}
      />
    </label>
  );
}

export function Select({ label, children, ...props }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <select
        className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 focus:border-primary bg-white"
        {...props}
      >
        {children}
      </select>
    </label>
  );
}

export function PageTitle({ title, subtitle }) {
  return (
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-secondary">{title}</h1>
      {subtitle && <p className="text-slate-500 mt-2">{subtitle}</p>}
    </div>
  );
}