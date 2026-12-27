import React from "react";
import PyramidMark from "./PyramidMark";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const Sidebar = ({ isOpen, onNavigate, theme }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { auth } = useAuth();
  const isDark = theme === "dark";

  const roleMenus = {
    admin: [
      { name: "Home", icon: "\u{1F3E0}", path: "/dashboard" },
      { name: "Statistics", icon: "\u{1F4C8}", path: "/profile" },
      { name: "Teachers List", icon: "\u{1F468}\u200D\u{1F3EB}", path: "/admin/teachers" },
      { name: "Students List", icon: "\u{1F9D1}\u200D\u{1F393}", path: "/admin/students" },
      { name: "Global Marks", icon: "\u{1F4CA}", path: "/marks" },
      { name: "Teacher Allocation", icon: "\u{1F9E9}", path: "/admin/allocations" },
      { name: "Send Notification", icon: "\u{1F4E2}", path: "/admin/notifications" },
    ],
    teacher: [
      { name: "Home", icon: "\u{1F3E0}", path: "/dashboard" },
      { name: "Attendance", icon: "\u{1F4C5}", path: "/attendance" },
      { name: "Upload Marks", icon: "\u{1F4CA}", path: "/marks" },
      { name: "Assignments", icon: "\u{1F4C4}", path: "/assignments" },
      { name: "My Classes", icon: "\u{1F3EB}", path: "/teacher/classes" },
      { name: "Notes", icon: "\u{1F4D6}", path: "/notes" },
    ],
    student: [
      { name: "Home", icon: "\u{1F3E0}", path: "/dashboard" },
      { name: "Profile", icon: "\u{1F464}", path: "/profile" },
      { name: "Marks", icon: "\u{1F4CA}", path: "/marks" },
      { name: "Attendance", icon: "\u{1F4C5}", path: "/attendance" },
      { name: "Assignments", icon: "\u{1F4C4}", path: "/assignments" },
      { name: "Notes", icon: "\u{1F4D6}", path: "/notes" },
      { name: "Games", icon: "🎮", path: "/games" },
    ],
  };

  const menuItems = roleMenus[auth?.role?.toLowerCase()] || roleMenus.student;

  return (
    <div
      className={`${
        isOpen ? "w-72" : "w-24"
      } h-screen sticky top-0 transition-all duration-300 flex flex-col z-20 hover:cursor-pointer border-r ${
        isDark
          ? "bg-slate-900 text-slate-100 border-slate-800"
          : "bg-white text-slate-700 border-slate-200 shadow-sm"
      }`}
    >
      <div className="px-4 pt-5 pb-5">
        <button
          type="button"
          className="w-full flex items-center justify-center cursor-pointer"
          onClick={() => {
            navigate("/dashboard");
            onNavigate?.();
          }}
          aria-label="Go to dashboard"
        >
          <PyramidMark className={isOpen ? "w-20 h-20 drop-shadow-lg" : "w-14 h-14 drop-shadow-md"} />
        </button>
      </div>

      <nav className="flex-1 min-h-0 overflow-y-auto px-4 mt-3 pb-4 space-y-2" aria-label="Main navigation">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path === "/games" && location.pathname.startsWith("/games/"));
          return (
            <button
              key={item.name}
              aria-label={item.name}
              aria-current={isActive ? "page" : undefined}
              title={!isOpen ? item.name : undefined}
              onClick={() => {
                navigate(item.path);
                onNavigate?.();
              }}
              className={`w-full flex items-center h-14 px-4 rounded-2xl transition-all duration-200 group cursor-pointer ${
                isActive
                  ? "bg-sky-600 text-white shadow-lg shadow-sky-600/25"
                  : isDark
                  ? "text-slate-200 hover:bg-white/10 hover:text-white"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <span
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-lg ${
                  isActive
                    ? "bg-white/20 text-white"
                    : isDark
                    ? "bg-white/10 text-white"
                    : "bg-slate-100 text-slate-800"
                }`}
              >
                {item.icon}
              </span>
              {isOpen && (
                <span className="ml-4 font-bold text-sm tracking-wide">
                  {item.name}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;

