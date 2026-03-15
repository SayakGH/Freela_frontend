import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";
import AppLayout from "./components/layout/AppLayout";
import AuthLayout from "./components/auth/AuthLayout";

// Route components
const routes = [
  { path: "/login", component: "LoginPage" },
  { path: "/signup", component: "SignupPage" },
  { path: "/dashboard", component: "DashboardPage", requiresAuth: true },
  { path: "/projects", component: "ProjectsPage", requiresAuth: true },
  { path: "/clients", component: "ClientsPage", requiresAuth: true },
  { path: "/invoices", component: "InvoicesPage", requiresAuth: true },
];

// Page components (lazy-loaded)
const LoginPage = lazy(() => import("./pages/auth/LoginPage"));
const SignupPage = lazy(() => import("./pages/auth/SignupPage"));
const DashboardPage = lazy(() => import("./pages/dashboard/DashboardPage"));
const ProjectsPage = lazy(() => import("./pages/projects/ProjectsPage"));
const ProjectDetailsPage = lazy(
  () => import("./pages/projects/ProjectDetailsPage"),
);
const ClientsPage = lazy(() => import("./pages/clients/ClientPage"));

const InvoicesPage = () => (
  <div className="flex flex-col items-center justify-center h-[60vh] animate-in fade-in zoom-in-95 duration-500">
    <div
      className="w-24 h-24 rounded-2xl flex items-center justify-center mb-6"
      style={{ background: "linear-gradient(135deg, #6366f1, #4338ca)" }}
    >
      <svg
        className="w-12 h-12 text-white"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    </div>
    <h2 className="text-3xl font-bold text-white mb-2">Invoices</h2>
    <p className="text-slate-500 max-w-md text-center">
      Create, send, and track your invoices. Get paid faster with professional
      billing tools
    </p>
  </div>
);

// Helper to check if route requires auth
const requiresAuth = (path) => {
  return path !== "/login" && path !== "/signup";
};

function App() {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-screen flex items-center justify-center"
          style={{ background: "#0f0f1a" }}
        >
          <div className="flex flex-col items-center gap-4">
            <div
              className="w-12 h-12 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin"
              role="status"
            />
            <p className="text-slate-500 text-sm animate-pulse">
              Loading Freela...
            </p>
          </div>
        </div>
      }
    >
      <Routes>
        {/* Public routes - wrapped in AuthLayout */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Protected routes - wrapped in AppLayout */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <AppLayout>
                <DashboardPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects"
          element={
            <ProtectedRoute>
              <AppLayout>
                <ProjectsPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects/:id"
          element={
            <ProtectedRoute>
              <AppLayout>
                <ProjectDetailsPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/clients"
          element={
            <ProtectedRoute>
              <AppLayout>
                <ClientsPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/invoices"
          element={
            <ProtectedRoute>
              <AppLayout>
                <InvoicesPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Redirect any unknown routes to dashboard */}
        <Route
          path="*"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Suspense>
  );
}

export default App;
