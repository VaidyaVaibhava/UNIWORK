import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./index.css";

// Auth
import { Login } from "./pages/auth/Login";

// Worker
import { WorkerToday } from "./pages/worker/WorkerToday";
import { WorkerStations } from "./pages/worker/WorkerStations";
import { WorkerTasks } from "./pages/worker/WorkerTasks";
import { WorkerLeave } from "./pages/worker/WorkerLeave";
import { WorkerProfile } from "./pages/worker/WorkerProfile";
import { WorkerNotifications } from "./pages/worker/WorkerNotifications";

// Supervisor
import { SupervisorDashboard } from "./pages/supervisor/SupervisorDashboard";
import { SupervisorTeam } from "./pages/supervisor/SupervisorTeam";
import { SupervisorCoverage } from "./pages/supervisor/SupervisorCoverage";
import { SupervisorApprovals } from "./pages/supervisor/SupervisorApprovals";
import { SupervisorNotifications } from "./pages/supervisor/SupervisorNotifications";

// Admin
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { AdminStaff } from "./pages/admin/AdminStaff";
import { AdminLocations } from "./pages/admin/AdminLocations";
import { AdminShifts } from "./pages/admin/AdminShifts";
import { AdminReports } from "./pages/admin/AdminReports";
import { AdminAudit } from "./pages/admin/AdminAudit";
import { AdminSettings } from "./pages/admin/AdminSettings";

// AI
import { AIAssistant } from "./components/shared/AIAssistant";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />

        {/* Worker routes */}
        <Route path="/worker/today" element={<WorkerToday />} />
        <Route path="/worker/stations" element={<WorkerStations />} />
        <Route path="/worker/tasks" element={<WorkerTasks />} />
        <Route path="/worker/leave" element={<WorkerLeave />} />
        <Route path="/worker/profile" element={<WorkerProfile />} />
        <Route path="/worker/notifications" element={<WorkerNotifications />} />

        {/* Supervisor routes */}
        <Route path="/supervisor/dashboard" element={<SupervisorDashboard />} />
        <Route path="/supervisor/team" element={<SupervisorTeam />} />
        <Route path="/supervisor/coverage" element={<SupervisorCoverage />} />
        <Route path="/supervisor/approvals" element={<SupervisorApprovals />} />
        <Route path="/supervisor/notifications" element={<SupervisorNotifications />} />

        {/* Admin routes */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/staff" element={<AdminStaff />} />
        <Route path="/admin/locations" element={<AdminLocations />} />
        <Route path="/admin/shifts" element={<AdminShifts />} />
        <Route path="/admin/reports" element={<AdminReports />} />
        <Route path="/admin/audit" element={<AdminAudit />} />
        <Route path="/admin/settings" element={<AdminSettings />} />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>

      {/* AI Assistant FAB — available on all authenticated pages */}
      <AIAssistant />
    </BrowserRouter>
  );
}
