# Connecting the React Frontend to this Backend

The React frontend (`/app/frontend`) currently uses an in-memory mock data layer at `src/services/mockData.js`. Follow these steps to swap it for live API calls against this Node.js + MySQL backend.

## 1. Point the frontend at your backend

Edit `frontend/.env`:

```
REACT_APP_BACKEND_URL=http://localhost:8001
```

(Or whatever URL/port you deployed the Node backend to.)

## 2. Drop in the API client

Create a new file `frontend/src/services/api.js` with the contents below. It implements **the exact same `api.*` surface** the existing UI already uses, so all dashboards, forms, and tables will keep working without changes.

```js
import axios from "axios";

const BASE = `${process.env.REACT_APP_BACKEND_URL}/api`;
const http = axios.create({ baseURL: BASE });

// Attach JWT from localStorage on every request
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

// ---- Domain api (matches mockData.js shape) ----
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

  // Analytics
  getAnalytics: () => http.get("/analytics").then((r) => r.data),

  // Static helpers
  getTimeSlots: () => [
    "09:00","09:30","10:00","10:30","11:00","11:30",
    "14:00","14:30","15:00","15:30","16:00","16:30",
  ],
};

export const SPECIALTIES = [
  "Cardiology", "Neurology", "Dermatology", "Pediatrics",
  "Orthopedics", "General Medicine", "Oncology", "Psychiatry",
];
```

## 3. Update imports

In every file that does `import { api, SPECIALTIES } from ".../services/mockData"`, change the path to `.../services/api`.

Quick search-and-replace:

```bash
cd frontend/src
grep -rl 'services/mockData' . | xargs sed -i 's|services/mockData|services/api|g'
```

## 4. Update AuthContext to call the real API

Replace the body of `frontend/src/context/AuthContext.jsx` with:

```jsx
import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("mv_user");
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) localStorage.setItem("mv_user", JSON.stringify(user));
    else localStorage.removeItem("mv_user");
  }, [user]);

  // Refresh user from server on app start (optional)
  useEffect(() => {
    if (localStorage.getItem("mv_token") && !user) {
      auth.me().then(setUser).catch(() => {});
    }
    // eslint-disable-next-line
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const u = await auth.login(email, password);
      setUser(u);
      return u;
    } finally { setLoading(false); }
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      const u = await auth.register(payload);
      setUser(u);
      return u;
    } finally { setLoading(false); }
  };

  const logout = () => {
    auth.logout();
    setUser(null);
  };

  // Keep this for the demo "Quick access" buttons on the login page.
  // It signs in via the real API using known seeded passwords.
  const loginAs = async (role) => {
    const map = {
      admin:        { email: "admin@medivault.com",     password: "admin123" },
      doctor:       { email: "doctor@medivault.com",    password: "doctor123" },
      receptionist: { email: "reception@medivault.com", password: "reception123" },
      patient:      { email: "patient@medivault.com",   password: "patient123" },
    };
    const c = map[role];
    if (!c) return null;
    return await login(c.email, c.password);
  };

  const updateProfile = (patch) => setUser((u) => ({ ...u, ...patch }));

  return (
    <AuthContext.Provider value={{ user, login, loginAs, logout, register, updateProfile, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
```

## 5. (Optional) Move notifications to the server

The current `NotificationContext` keeps notifications in localStorage per role. To make them user-specific and persisted in MySQL, replace the body with calls to `/api/notifications`. The backend already exposes:

- `GET /api/notifications`
- `POST /api/notifications` (create one for the current user, or pass `user_id` to create for someone else)
- `PUT /api/notifications/:id/read`
- `POST /api/notifications/read-all`
- `DELETE /api/notifications/:id`

## 6. CORS

The backend already enables CORS based on `CORS_ORIGIN` in `.env`. For local dev set:

```
CORS_ORIGIN=http://localhost:3000
```

For production set it to your real frontend origin.

## 7. Smoke test

```bash
# 1) Start backend
cd backend-node && npm run dev

# 2) In another terminal, start frontend
cd frontend && yarn start

# 3) Open http://localhost:3000 — click any demo account card to sign in.
#    Try: book an appointment as patient → it should appear in receptionist queue + admin charts.
```

That's it — your React app is now live against MySQL, and every form submission will persist real rows to the database.
