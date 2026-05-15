import { NavLink } from "react-router-dom";

const navLists = [
  { path: "/", title: "MAIN" },
  { path: "/Job", title: "JOB SEARCH" },
  { path: "/Admin", title: "ADMIN" },
  { path: "/Appl", title: "MANAGE APPLICANTS" }
];

export default function Navlists() {
  return (
    <nav className="flex flex-col w-[260px] py-4 bg-white min-h-screen">
      {navLists.map((item) => (
        <NavLink
          key={item.title}
          to={item.path}
          className={({ isActive }) => `
            relative px-8 py-4 transition-all text-[13px] font-bold uppercase tracking-wider
            flex items-center
            ${isActive 
              ? "bg-[#EBF5FF] text-[#3B82F6] border-r-[3px] border-[#3B82F6]" 
              : "text-[#6B7280] hover:bg-gray-50 border-r-[3px] border-transparent"}
          `}
          style={{ textDecoration: 'none' }} 
        >
          {item.title}
        </NavLink>
      ))}
    </nav>
  );
}