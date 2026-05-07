export const roleHome = (role) => {
  if (role === "admin") return "/admin/dashboard";
  if (role === "employer") return "/employer/dashboard";
  return "/jobseeker/dashboard";
};