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
      } h-screen sticky top-0 transition-[width] duration-300 flex flex-col z-20 border-r ${
        isDark
          ? "bg-[linear-gradient(165deg,#172554_0%,#0f172a_38%,#0b1224_100%)] text-slate-100 border-blue-950 shadow-[5px_0_22px_#02061730]"
          : "bg-[linear-gradient(165deg,#eff6ff_0%,#f8fbff_38%,#e8f1ff_100%)] text-slate-700 border-blue-200/80 shadow-[4px_0_18px_#1e40af0d]"
      }`}
    >
      <div className={`mx-3 mt-4 rounded-3xl border px-2 py-4 ${isDark
        ? "border-blue-400/15 bg-[linear-gradient(135deg,#1e3a5f,#17233e)] shadow-[0_8px_20px_#02061730]"
        : "border-blue-200/80 bg-[linear-gradient(135deg,#ffffff,#dbeafe)] shadow-[0_6px_16px_#2563eb12]"}`}>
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

      <nav className="flex-1 min-h-0 overflow-y-auto px-3 mt-5 pb-4 space-y-2" aria-label="Main navigation">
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
              className={`relative w-full flex items-center h-14 rounded-2xl transition-[background,box-shadow,color] duration-200 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${isOpen ? "px-3" : "justify-center"} ${
                isActive
                  ? "bg-[linear-gradient(110deg,#1d4ed8,#2563eb_55%,#0284c7)] text-white shadow-[0_6px_16px_#2563eb38] ring-1 ring-blue-400/40"
                  : isDark
                  ? "text-blue-100/85 hover:bg-blue-400/10 hover:text-white"
                  : "text-slate-700 hover:bg-blue-100/80 hover:text-blue-900"
              }`}
            >
              {isActive && <span aria-hidden="true" className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-sky-200" />}
              <span
                className={`w-9 h-9 shrink-0 rounded-xl flex items-center justify-center text-lg transition-colors ${
                  isActive
                    ? "bg-white/20 text-white ring-1 ring-white/20"
                    : isDark
                    ? "bg-blue-400/10 text-white group-hover:bg-blue-400/20"
                    : "bg-white/80 text-blue-900 ring-1 ring-blue-200/70 group-hover:bg-white"
                }`}
              >
                {item.icon}
              </span>
              {isOpen && (
                <span className="ml-3 font-semibold text-sm tracking-wide">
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

