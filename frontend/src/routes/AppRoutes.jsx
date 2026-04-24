import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ProtectedRoute, RoleGuard } from "../components/ProtectedRoute";
import { DashboardLayout } from "../layouts/DashboardLayout";
import LoginPage from "../pages/LoginPage";
import NotFoundPage from "../pages/NotFoundPage";
import NotificationsPage from "../pages/NotificationsPage";

import AdminDashboard from "../dashboards/admin/AdminDashboard";
import ManageDoctors from "../dashboards/admin/ManageDoctors";
import ManagePatients from "../dashboards/admin/ManagePatients";
import ManageReceptionists from "../dashboards/admin/ManageReceptionists";

import DoctorDashboard from "../dashboards/doctor/DoctorDashboard";
import DoctorAppointments from "../dashboards/doctor/DoctorAppointments";
import AddPrescription from "../dashboards/doctor/AddPrescription";
import PrescriptionHistory from "../dashboards/doctor/PrescriptionHistory";
import Availability from "../dashboards/doctor/Availability";

import ReceptionistDashboard from "../dashboards/receptionist/ReceptionistDashboard";
import PatientRegistration from "../dashboards/receptionist/PatientRegistration";
import ReceptionBookAppointment from "../dashboards/receptionist/BookAppointment";
import QueueManagement from "../dashboards/receptionist/QueueManagement";
import DoctorAvailability from "../dashboards/receptionist/DoctorAvailability";

import PatientDashboard from "../dashboards/patient/PatientDashboard";
import PatientBookAppointment from "../dashboards/patient/BookAppointment";
import AppointmentHistory from "../dashboards/patient/AppointmentHistory";
import Prescriptions from "../dashboards/patient/Prescriptions";
import Profile from "../dashboards/patient/Profile";

import { useAuth } from "../context/AuthContext";

const RootRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={`/${user.role}`} replace />;
};

export const AppRoutes = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Admin */}
      <Route path="/admin" element={<ProtectedRoute><RoleGuard roles={["admin"]}><DashboardLayout /></RoleGuard></ProtectedRoute>}>
        <Route index element={<AdminDashboard />} />
        <Route path="doctors" element={<ManageDoctors />} />
        <Route path="patients" element={<ManagePatients />} />
        <Route path="receptionists" element={<ManageReceptionists />} />
        <Route path="notifications" element={<NotificationsPage />} />
      </Route>

      {/* Doctor */}
      <Route path="/doctor" element={<ProtectedRoute><RoleGuard roles={["doctor"]}><DashboardLayout /></RoleGuard></ProtectedRoute>}>
        <Route index element={<DoctorDashboard />} />
        <Route path="appointments" element={<DoctorAppointments />} />
        <Route path="add-prescription" element={<AddPrescription />} />
        <Route path="prescriptions" element={<PrescriptionHistory />} />
        <Route path="availability" element={<Availability />} />
        <Route path="notifications" element={<NotificationsPage />} />
      </Route>

      {/* Receptionist */}
      <Route path="/receptionist" element={<ProtectedRoute><RoleGuard roles={["receptionist"]}><DashboardLayout /></RoleGuard></ProtectedRoute>}>
        <Route index element={<ReceptionistDashboard />} />
        <Route path="register" element={<PatientRegistration />} />
        <Route path="book" element={<ReceptionBookAppointment />} />
        <Route path="queue" element={<QueueManagement />} />
        <Route path="doctors" element={<DoctorAvailability />} />
        <Route path="notifications" element={<NotificationsPage />} />
      </Route>

      {/* Patient */}
      <Route path="/patient" element={<ProtectedRoute><RoleGuard roles={["patient"]}><DashboardLayout /></RoleGuard></ProtectedRoute>}>
        <Route index element={<PatientDashboard />} />
        <Route path="book" element={<PatientBookAppointment />} />
        <Route path="history" element={<AppointmentHistory />} />
        <Route path="prescriptions" element={<Prescriptions />} />
        <Route path="profile" element={<Profile />} />
        <Route path="notifications" element={<NotificationsPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </BrowserRouter>
);
