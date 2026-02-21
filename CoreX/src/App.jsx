import { Routes, Route, Navigate } from "react-router-dom";

import PublicLayout from "./layouts/PublicLayout.jsx";
import AdminLayout from "./layouts/AdminLayout.jsx";

import PublicHome from "./pages/PublicHome.jsx";
import StartProject from "./pages/StartProject.jsx";

// ProjectDetails
import ProjectDetails from "./pages/ProjectDetails.jsx";

// Admin pages
import Login from "./pages/admin/Login.jsx";
import DashboardHome from "./pages/admin/DashboardHome.jsx";
import ProjectsList from "./pages/admin/ProjectsList.jsx";
import ProjectForm from "./pages/admin/ProjectForm.jsx";

// Protect admin
import ProtectedRoute from "./components/admin/ProtectedRoute.jsx";

const App = () => {
  return (
    <Routes>
      {/* PUBLIC */}
      <Route element={<PublicLayout />}>
        <Route index element={<PublicHome />} />

        {/* NEW PAGE */}
        <Route path="start-project" element={<StartProject />} />

        {/* Project details (if you have it) */}
        <Route path="projects/:id" element={<ProjectDetails />} />
      </Route>

      {/* ADMIN LOGIN */}
      <Route path="/admin/login" element={<Login />} />

      {/* ADMIN (Protected) */}
      <Route path="/admin" element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="projects" element={<ProjectsList />} />
          <Route path="projects/new" element={<ProjectForm mode="create" />} />
          <Route path="projects/:id/edit" element={<ProjectForm mode="edit" />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
