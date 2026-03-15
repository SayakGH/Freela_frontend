import { useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const pageTitles = {
  "/dashboard": {
    title: "Dashboard",
    subtitle: "Welcome back! Here what happening.",
  },
  "/projects": {
    title: "Projects",
    subtitle: "Manage and track all your client projects.",
  },
  "/invoices": {
    title: "Invoices",
    subtitle: "Create, send, and track your invoices.",
  },
};

function Topbar() {
  const location = useLocation();
  const { user } = useAuth();
  const page = pageTitles[location.pathname] ?? {
    title: "Freela",
    subtitle: "",
  };

  return (
    <header
      className="fixed top-0 right-0 z-40 flex items-center"
      style={{
        left: "240px",
        height: "64px",
        padding: "0 2rem",
        background: "rgba(15, 15, 26, 0.8)",
        borderBottom: "1px solid rgba(99, 102, 241, 0.12)",
        backdropFilter: "blur(20px)",
      }}
    >
      {/* Page title */}
      <div className="flex-1">
        <h1 className="text-white font-bold text-lg leading-none">
          {page.title}
        </h1>
        {page.subtitle && (
          <p className="text-xs text-slate-500 mt-0.5">{page.subtitle}</p>
        )}
      </div>

      {/* Search bar */}
      <div
        className="hidden md:flex items-center gap-2 rounded-xl px-3 py-2 mr-4 text-sm text-slate-500"
        style={{
          background: "rgba(99,102,241,0.06)",
          border: "1px solid rgba(99,102,241,0.12)",
          width: "220px",
        }}
      >
        <svg
          className="w-4 h-4 shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <span>Search…</span>
        <kbd
          className="ml-auto text-xs px-1.5 py-0.5 rounded"
          style={{ background: "rgba(99,102,241,0.15)", color: "#818cf8" }}
        >
          ⌘K
        </kbd>
      </div>

      {/* Notification bell */}
      <button className="relative p-2 rounded-xl text-slate-500 hover:text-slate-300 hover:bg-[rgba(99,102,241,0.08)] transition-all duration-200 mr-2">
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </svg>
        {/* Notification dot */}
        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-400 ring-2 ring-[#0f0f1a]" />
      </button>

      {/* User avatar */}
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold cursor-pointer"
        style={{ background: "linear-gradient(135deg, #6366f1, #4338ca)" }}
        title={user?.email}
      >
        {user?.email ? user.email.slice(0, 2).toUpperCase() : "FR"}
      </div>
    </header>
  );
}

export default Topbar;
