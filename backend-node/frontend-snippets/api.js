// =====================================================================
// MediVault — Real backend client (drop-in replacement for mockData.js)
// =====================================================================
// Use this file instead of mockData.js once you have the Node + MySQL
// backend running. It exposes the same `api.*` surface so dashboards,
// forms, and tables work without changes.
//
// HOW TO USE:
//   1) Place this file at /app/frontend/src/services/api.js
//   2) Update imports across the app:
//        import { api, SPECIALTIES } from "../services/api";
//      (or run: grep -rl 'services/mockData' src/ | xargs sed -i 's|services/mockData|services/api|g')
//   3) Replace AuthContext per INTEGRATION.md
// =====================================================================

import axios from "axios";

const BASE = `${process.env.REACT_APP_BACKEND_URL}/api`;
const http = axios.create({ baseURL: BASE });

http.interceptors.request.use((cfg) => {
  const t = localStorage.getItem("mv_token");
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

// ---- Auth ----
export const auth = {
  login: (email, password) =>
    http.post("/auth/login", { email, password }).then((r) => {
      localStorage.setItem("mv_token", r.data.token);
      return r.data.user;
    }),
  register: (payload) =>
    http.post("/auth/register", payload).then((r) => {
      localStorage.setItem("mv_token", r.data.token);
      return r.data.user;
    }),
  me: () => http.get("/auth/me").then((r) => r.data.user),
  logout: () => localStorage.removeItem("mv_token"),
};

// ---- Domain API (matches existing mockData.js shape exactly) ----
export const api = {
  // Doctors
  getDoctors: () => http.get("/doctors").then((r) => r.data),
  addDoctor: (d) => http.post("/doctors", d).then((r) => r.data),
  updateDoctor: (id, patch) => http.put(`/doctors/${id}`, patch).then((r) => r.data),
  deleteDoctor: (id) => http.delete(`/doctors/${id}`).then((r) => r.data),

  // Patients
  getPatients: () => http.get("/patients").then((r) => r.data),
  addPatient: (p) => http.post("/patients", p).then((r) => r.data),
  updatePatient: (id, patch) => http.put(`/patients/${id}`, patch).then((r) => r.data),
  deletePatient: (id) => http.delete(`/patients/${id}`).then((r) => r.data),

  // Receptionists
  getReceptionists: () => http.get("/receptionists").then((r) => r.data),
  addReceptionist: (r) => http.post("/receptionists", r).then((res) => res.data),
  updateReceptionist: (id, patch) => http.put(`/receptionists/${id}`, patch).then((r) => r.data),
  deleteReceptionist: (id) => http.delete(`/receptionists/${id}`).then((r) => r.data),

  // Appointments
  getAppointments: (filter = {}) =>
    http.get("/appointments", { params: filter }).then((r) => r.data),
  bookAppointment: (data) => http.post("/appointments", data).then((r) => r.data),
  updateAppointment: (id, patch) => http.put(`/appointments/${id}`, patch).then((r) => r.data),
  cancelAppointment: (id) => http.delete(`/appointments/${id}`).then((r) => r.data),

  // Prescriptions
  getPrescriptions: (filter = {}) =>
    http.get("/prescriptions", { params: filter }).then((r) => r.data),
  addPrescription: (p) => http.post("/prescriptions", p).then((r) => r.data),

  // Queue
  getQueue: () => http.get("/queue").then((r) => r.data),
  advanceQueue: () => http.post("/queue/advance").then((r) => r.data),

  // Notifications
  getNotifications: () => http.get("/notifications").then((r) => r.data),
  createNotification: (n) => http.post("/notifications", n).then((r) => r.data),
  markNotificationRead: (id) => http.put(`/notifications/${id}/read`).then((r) => r.data),
  markAllNotificationsRead: () => http.post("/notifications/read-all").then((r) => r.data),
  deleteNotification: (id) => http.delete(`/notifications/${id}`).then((r) => r.data),

  // Analytics
  getAnalytics: () => http.get("/analytics").then((r) => r.data),

  // Static
  getTimeSlots: () => [
    "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
    "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
  ],
};

export const SPECIALTIES = [
  "Cardiology", "Neurology", "Dermatology", "Pediatrics",
  "Orthopedics", "General Medicine", "Oncology", "Psychiatry",
];
