import { Navigate } from 'react-router-dom';

// ─── Route Configuration ───────────────────────────────────────────────────────
const routes = [
  {
    path: '/login',
    element: null, // Element handled in App.jsx
    requiresAuth: false,
  },
  {
    path: '/signup',
    element: null, // Element handled in App.jsx
    requiresAuth: false,
  },
  {
    path: '/dashboard',
    element: null, // Element handled in App.jsx
    requiresAuth: true,
  },
  {
    path: '/projects',
    element: null, // Element handled in App.jsx
    requiresAuth: true,
  },
  {
    path: '/invoices',
    element: null, // Element handled in App.jsx
    requiresAuth: true,
  },
  {
    path: '*',
    element: <Navigate to="/dashboard" replace />,
  },
];

export default routes;
