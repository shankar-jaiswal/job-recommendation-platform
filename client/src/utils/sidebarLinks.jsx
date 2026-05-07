import {
  FiHome,
  FiUser,
  FiCheckCircle,
  FiList,
  FiBell,
  FiPlusCircle,
  FiBriefcase,
  FiBarChart2,
} from "react-icons/fi";

export const jobSeekerLinks = [
  { to: "/jobseeker/dashboard", label: "Dashboard", icon: <FiHome /> },
  { to: "/jobseeker/profile", label: "Profile", icon: <FiUser /> },
  { to: "/jobseeker/recommendations", label: "Recommendations", icon: <FiCheckCircle /> },
  { to: "/jobseeker/applications", label: "Applications", icon: <FiList /> },
  { to: "/jobseeker/notifications", label: "Notifications", icon: <FiBell /> },
];

export const employerLinks = [
  { to: "/employer/dashboard", label: "Dashboard", icon: <FiHome /> },
  { to: "/employer/post-job", label: "Post Job", icon: <FiPlusCircle /> },
  { to: "/employer/jobs", label: "Manage Jobs", icon: <FiBriefcase /> },
  { to: "/employer/notifications", label: "Notifications", icon: <FiBell /> },
];

export const adminLinks = [
  { to: "/admin/dashboard", label: "Dashboard", icon: <FiBarChart2 /> },
  { to: "/admin/jobs", label: "Manage Jobs", icon: <FiBriefcase /> },
];