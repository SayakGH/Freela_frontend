function AuthLayout({ children }) {
  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "#0f0f1a" }}
    >
      {/* Ambient background glows */}
      <div
        className="ambient-glow"
        style={{
          width: "700px",
          height: "700px",
          background:
            "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
          top: "-200px",
          left: "-200px",
        }}
      />
      <div
        className="ambient-glow"
        style={{
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(67,56,202,0.1) 0%, transparent 70%)",
          bottom: "-150px",
          right: "-100px",
        }}
      />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-md px-4 animate-in">
        {/* Brand header */}
        <div className="flex flex-col items-center mb-8">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
            style={{
              background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
              boxShadow: "0 0 30px rgba(99,102,241,0.4)",
            }}
          >
            <svg
              className="w-6 h-6 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold text-gradient tracking-tight">
            Freela
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Your freelancer command center
          </p>
        </div>

        {children}
      </div>
    </div>
  );
}

export default AuthLayout;
