// Mock data service - simulates API using Promises + localStorage
// All functions return Promises to emulate async behavior.

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

const DOCTORS = [
  { id: "d-001", name: "Dr. Marcus Okafor", specialty: "Cardiology", email: "marcus@medivault.com", phone: "+1 415 555 0101", avatar: "https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=300&w=300", experience: 14, rating: 4.8, available: true, fee: 180, patients: 1240 },
  { id: "d-002", name: "Dr. Lina Petrov", specialty: "Neurology", email: "lina@medivault.com", phone: "+1 415 555 0102", avatar: "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=300&w=300", experience: 11, rating: 4.9, available: true, fee: 210, patients: 980 },
  { id: "d-003", name: "Dr. Sanjay Iyer", specialty: "Dermatology", email: "sanjay@medivault.com", phone: "+1 415 555 0103", avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop", experience: 9, rating: 4.6, available: true, fee: 140, patients: 860 },
  { id: "d-004", name: "Dr. Noor Al-Sayed", specialty: "Pediatrics", email: "noor@medivault.com", phone: "+1 415 555 0104", avatar: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&h=300&fit=crop", experience: 16, rating: 4.9, available: false, fee: 160, patients: 1510 },
  { id: "d-005", name: "Dr. Ethan Wright", specialty: "Orthopedics", email: "ethan@medivault.com", phone: "+1 415 555 0105", avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=300&h=300&fit=crop", experience: 18, rating: 4.7, available: true, fee: 200, patients: 1320 },
  { id: "d-006", name: "Dr. Hana Takeda", specialty: "General Medicine", email: "hana@medivault.com", phone: "+1 415 555 0106", avatar: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=300&h=300&fit=crop", experience: 7, rating: 4.5, available: true, fee: 120, patients: 640 },
];

const PATIENTS = [
  { id: "p-001", name: "Amelia Chen", email: "patient@medivault.com", phone: "+1 415 555 0198", gender: "Female", age: 32, bloodGroup: "O+", lastVisit: "2026-02-08" },
  { id: "p-002", name: "Jordan Kim", email: "jordan@mail.com", phone: "+1 415 555 0199", gender: "Male", age: 41, bloodGroup: "A-", lastVisit: "2026-02-04" },
  { id: "p-003", name: "Fatima Rahman", email: "fatima@mail.com", phone: "+1 415 555 0200", gender: "Female", age: 28, bloodGroup: "B+", lastVisit: "2026-01-29" },
  { id: "p-004", name: "Luis Alvarez", email: "luis@mail.com", phone: "+1 415 555 0201", gender: "Male", age: 55, bloodGroup: "AB+", lastVisit: "2026-02-10" },
  { id: "p-005", name: "Sofia Rossi", email: "sofia@mail.com", phone: "+1 415 555 0202", gender: "Female", age: 36, bloodGroup: "O-", lastVisit: "2026-02-11" },
  { id: "p-006", name: "Daniel Osei", email: "daniel@mail.com", phone: "+1 415 555 0203", gender: "Male", age: 47, bloodGroup: "A+", lastVisit: "2026-01-25" },
  { id: "p-007", name: "Yuki Tanaka", email: "yuki@mail.com", phone: "+1 415 555 0204", gender: "Female", age: 24, bloodGroup: "B-", lastVisit: "2026-02-02" },
  { id: "p-008", name: "Marcus Laurent", email: "marcus.l@mail.com", phone: "+1 415 555 0205", gender: "Male", age: 62, bloodGroup: "O+", lastVisit: "2026-02-12" },
];

const RECEPTIONISTS = [
  { id: "r-001", name: "Priya Sharma", email: "reception@medivault.com", phone: "+1 415 555 0301", shift: "Morning", active: true },
  { id: "r-002", name: "Anaya Khan", email: "anaya@medivault.com", phone: "+1 415 555 0302", shift: "Evening", active: true },
  { id: "r-003", name: "Liam O'Brien", email: "liam@medivault.com", phone: "+1 415 555 0303", shift: "Night", active: false },
];

const today = new Date();
const iso = (d) => d.toISOString().split("T")[0];
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate()+n); return x; };

const APPOINTMENTS = [
  { id: "a-001", patientId: "p-001", patientName: "Amelia Chen", doctorId: "d-001", doctorName: "Dr. Marcus Okafor", specialty: "Cardiology", date: iso(today), time: "10:30", status: "confirmed", reason: "Follow-up ECG review", token: "A-012", fee: 180 },
  { id: "a-002", patientId: "p-002", patientName: "Jordan Kim", doctorId: "d-002", doctorName: "Dr. Lina Petrov", specialty: "Neurology", date: iso(today), time: "11:15", status: "confirmed", reason: "Migraine consultation", token: "A-013", fee: 210 },
  { id: "a-003", patientId: "p-003", patientName: "Fatima Rahman", doctorId: "d-001", doctorName: "Dr. Marcus Okafor", specialty: "Cardiology", date: iso(today), time: "14:00", status: "pending", reason: "Chest pain evaluation", token: "A-014", fee: 180 },
  { id: "a-004", patientId: "p-004", patientName: "Luis Alvarez", doctorId: "d-005", doctorName: "Dr. Ethan Wright", specialty: "Orthopedics", date: iso(addDays(today, 1)), time: "09:00", status: "confirmed", reason: "Knee pain", token: "A-021", fee: 200 },
  { id: "a-005", patientId: "p-005", patientName: "Sofia Rossi", doctorId: "d-003", doctorName: "Dr. Sanjay Iyer", specialty: "Dermatology", date: iso(addDays(today, 2)), time: "15:30", status: "confirmed", reason: "Skin rash", token: "A-031", fee: 140 },
  { id: "a-006", patientId: "p-001", patientName: "Amelia Chen", doctorId: "d-006", doctorName: "Dr. Hana Takeda", specialty: "General Medicine", date: iso(addDays(today, -14)), time: "10:00", status: "completed", reason: "Annual check-up", token: "A-102", fee: 120 },
  { id: "a-007", patientId: "p-001", patientName: "Amelia Chen", doctorId: "d-001", doctorName: "Dr. Marcus Okafor", specialty: "Cardiology", date: iso(addDays(today, -30)), time: "11:45", status: "completed", reason: "ECG baseline", token: "A-210", fee: 180 },
  { id: "a-008", patientId: "p-006", patientName: "Daniel Osei", doctorId: "d-002", doctorName: "Dr. Lina Petrov", specialty: "Neurology", date: iso(addDays(today, -3)), time: "13:00", status: "cancelled", reason: "Dizziness", token: "A-420", fee: 210 },
];

const PRESCRIPTIONS = [
  { id: "pr-001", patientId: "p-001", patientName: "Amelia Chen", doctorId: "d-001", doctorName: "Dr. Marcus Okafor", date: iso(addDays(today, -14)), status: "ready", diagnosis: "Mild hypertension", notes: "Lifestyle changes + monitor BP daily.", medicines: [
    { name: "Amlodipine 5mg", dosage: "1 tablet", frequency: "Once daily", duration: "30 days" },
    { name: "Vitamin D3 1000IU", dosage: "1 capsule", frequency: "Once daily", duration: "60 days" },
  ]},
  { id: "pr-002", patientId: "p-002", patientName: "Jordan Kim", doctorId: "d-002", doctorName: "Dr. Lina Petrov", date: iso(addDays(today, -10)), status: "filled", diagnosis: "Tension headache", notes: "Hydration, reduce screen time.", medicines: [
    { name: "Ibuprofen 400mg", dosage: "1 tablet", frequency: "As needed", duration: "7 days" },
  ]},
  { id: "pr-003", patientId: "p-001", patientName: "Amelia Chen", doctorId: "d-006", doctorName: "Dr. Hana Takeda", date: iso(addDays(today, -30)), status: "filled", diagnosis: "Seasonal allergy", notes: "Avoid allergens; follow-up in 2 weeks if worse.", medicines: [
    { name: "Cetirizine 10mg", dosage: "1 tablet", frequency: "Night", duration: "10 days" },
  ]},
];

// Analytics mock
const dailyPatients = Array.from({ length: 14 }, (_, i) => {
  const d = addDays(today, i - 13);
  const base = 60 + Math.round(Math.sin(i / 2) * 12 + Math.random() * 18);
  return { date: iso(d), label: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }), patients: base, newPatients: Math.round(base * 0.35) };
});

const revenueWeekly = Array.from({ length: 8 }, (_, i) => {
  const w = `W${i + 1}`;
  return { week: w, revenue: 14000 + Math.round(Math.random() * 8000) + i * 600, expenses: 8000 + Math.round(Math.random() * 2000) };
});

const doctorPerformance = DOCTORS.map((d) => ({
  name: d.name.replace("Dr. ", ""),
  patients: Math.round(80 + Math.random() * 140),
  rating: d.rating,
  revenue: Math.round(2000 + Math.random() * 12000),
}));

const appointmentTrend = Array.from({ length: 12 }, (_, i) => {
  const d = new Date(today.getFullYear(), i, 1);
  return { month: d.toLocaleDateString("en-US", { month: "short" }), confirmed: Math.round(180 + Math.random() * 80), cancelled: Math.round(20 + Math.random() * 30) };
});

const appointmentStatusPie = [
  { name: "Confirmed", value: 412 },
  { name: "Pending", value: 58 },
  { name: "Completed", value: 940 },
  { name: "Cancelled", value: 74 },
];

// Queue (today's in-clinic)
const QUEUE = [
  { token: "A-010", patientName: "Ravi Desai", doctor: "Dr. Okafor", status: "done", waitedMin: 22 },
  { token: "A-011", patientName: "Elena Popov", doctor: "Dr. Petrov", status: "done", waitedMin: 18 },
  { token: "A-012", patientName: "Amelia Chen", doctor: "Dr. Okafor", status: "active", waitedMin: 6 },
  { token: "A-013", patientName: "Jordan Kim", doctor: "Dr. Petrov", status: "waiting", waitedMin: 0 },
  { token: "A-014", patientName: "Fatima Rahman", doctor: "Dr. Okafor", status: "waiting", waitedMin: 0 },
  { token: "A-015", patientName: "Luis Alvarez", doctor: "Dr. Wright", status: "waiting", waitedMin: 0 },
  { token: "A-016", patientName: "Sofia Rossi", doctor: "Dr. Iyer", status: "waiting", waitedMin: 0 },
  { token: "A-017", patientName: "Daniel Osei", doctor: "Dr. Takeda", status: "waiting", waitedMin: 0 },
];

// Time slots
const TIME_SLOTS = [
  "09:00","09:30","10:00","10:30","11:00","11:30",
  "14:00","14:30","15:00","15:30","16:00","16:30",
];

// In-memory copies so we can mutate during the session
const store = {
  doctors: [...DOCTORS],
  patients: [...PATIENTS],
  receptionists: [...RECEPTIONISTS],
  appointments: [...APPOINTMENTS],
  prescriptions: [...PRESCRIPTIONS],
  queue: [...QUEUE],
};

export const api = {
  // Doctors
  getDoctors: async () => { await delay(); return store.doctors; },
  addDoctor: async (d) => { await delay(); const entry = { id: "d-" + Math.random().toString(36).slice(2,7), rating: 4.5, patients: 0, available: true, experience: 1, fee: 120, ...d }; store.doctors.unshift(entry); return entry; },
  updateDoctor: async (id, patch) => { await delay(); store.doctors = store.doctors.map(d => d.id === id ? { ...d, ...patch } : d); return store.doctors.find(d => d.id === id); },
  deleteDoctor: async (id) => { await delay(); store.doctors = store.doctors.filter(d => d.id !== id); return true; },

  // Patients
  getPatients: async () => { await delay(); return store.patients; },
  addPatient: async (p) => { await delay(); const entry = { id: "p-" + Math.random().toString(36).slice(2,7), lastVisit: iso(today), ...p }; store.patients.unshift(entry); return entry; },
  updatePatient: async (id, patch) => { await delay(); store.patients = store.patients.map(p => p.id === id ? { ...p, ...patch } : p); return store.patients.find(p => p.id === id); },
  deletePatient: async (id) => { await delay(); store.patients = store.patients.filter(p => p.id !== id); return true; },

  // Receptionists
  getReceptionists: async () => { await delay(); return store.receptionists; },
  addReceptionist: async (r) => { await delay(); const entry = { id: "r-" + Math.random().toString(36).slice(2,7), active: true, ...r }; store.receptionists.unshift(entry); return entry; },
  updateReceptionist: async (id, patch) => { await delay(); store.receptionists = store.receptionists.map(r => r.id === id ? { ...r, ...patch } : r); return store.receptionists.find(r => r.id === id); },
  deleteReceptionist: async (id) => { await delay(); store.receptionists = store.receptionists.filter(r => r.id !== id); return true; },

  // Appointments
  getAppointments: async (filter = {}) => {
    await delay();
    let list = [...store.appointments];
    if (filter.patientId) list = list.filter(a => a.patientId === filter.patientId);
    if (filter.doctorId) list = list.filter(a => a.doctorId === filter.doctorId);
    if (filter.date) list = list.filter(a => a.date === filter.date);
    if (filter.status) list = list.filter(a => a.status === filter.status);
    return list.sort((a,b) => (b.date + b.time).localeCompare(a.date + a.time));
  },
  bookAppointment: async (data) => {
    await delay();
    const doc = store.doctors.find(d => d.id === data.doctorId);
    const pat = store.patients.find(p => p.id === data.patientId) || { id: data.patientId, name: data.patientName };
    const entry = {
      id: "a-" + Math.random().toString(36).slice(2,7),
      patientId: pat.id,
      patientName: pat.name,
      doctorId: doc?.id,
      doctorName: doc?.name,
      specialty: doc?.specialty,
      status: "confirmed",
      token: "A-" + (100 + Math.floor(Math.random() * 900)),
      fee: doc?.fee || 150,
      ...data,
    };
    store.appointments.unshift(entry);
    return entry;
  },
  updateAppointment: async (id, patch) => {
    await delay();
    store.appointments = store.appointments.map(a => a.id === id ? { ...a, ...patch } : a);
    return store.appointments.find(a => a.id === id);
  },
  cancelAppointment: async (id) => {
    await delay();
    store.appointments = store.appointments.map(a => a.id === id ? { ...a, status: "cancelled" } : a);
    return store.appointments.find(a => a.id === id);
  },

  // Prescriptions
  getPrescriptions: async (filter = {}) => {
    await delay();
    let list = [...store.prescriptions];
    if (filter.patientId) list = list.filter(p => p.patientId === filter.patientId);
    if (filter.doctorId) list = list.filter(p => p.doctorId === filter.doctorId);
    return list.sort((a,b) => b.date.localeCompare(a.date));
  },
  addPrescription: async (p) => {
    await delay();
    const entry = { id: "pr-" + Math.random().toString(36).slice(2,7), date: iso(today), status: "ready", ...p };
    store.prescriptions.unshift(entry);
    return entry;
  },

  // Queue
  getQueue: async () => { await delay(); return store.queue; },
  advanceQueue: async () => {
    await delay();
    const idx = store.queue.findIndex(q => q.status === "active");
    if (idx >= 0) {
      store.queue[idx].status = "done";
      if (store.queue[idx + 1]) store.queue[idx + 1].status = "active";
    }
    return store.queue;
  },

  // Analytics
  getAnalytics: async () => {
    await delay();
    return {
      dailyPatients,
      revenueWeekly,
      doctorPerformance,
      appointmentTrend,
      appointmentStatusPie,
      kpi: {
        patientsToday: dailyPatients.at(-1).patients,
        revenueMonth: 82340,
        appointmentsToday: store.appointments.filter(a => a.date === iso(today)).length,
        activeDoctors: store.doctors.filter(d => d.available).length,
      },
    };
  },
  getTimeSlots: () => TIME_SLOTS,
};

export const SPECIALTIES = [
  "Cardiology", "Neurology", "Dermatology", "Pediatrics", "Orthopedics", "General Medicine", "Oncology", "Psychiatry",
];
