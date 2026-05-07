// Seed demo accounts + sample data. Run: `npm run seed` (use --reset to drop+recreate tables)
require("dotenv").config();
const bcrypt = require("bcryptjs");
const { sequelize, User, Appointment, Prescription, Medicine, QueueToken, Notification } = require("../models");
const { shortId, todayISO } = require("../utils/helpers");

const ROUNDS = Number(process.env.BCRYPT_ROUNDS || 10);
const reset = process.argv.includes("--reset");

const iso = (d) => d.toISOString().slice(0, 10);
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const today = new Date();

(async () => {
  try {
    await sequelize.authenticate();
    console.log("✓ DB connected");

    if (reset) {
      console.log("→ Dropping & recreating tables...");
      await sequelize.sync({ force: true });
    } else {
      await sequelize.sync({ alter: true });
    }

    const hash = (pw) => bcrypt.hash(pw, ROUNDS);

    // --- DEMO ACCOUNTS ---
    const accounts = [
      { id: "u-admin", email: "admin@medivault.com", password: "admin123", role: "admin", name: "Evelyn Hart", title: "System Administrator", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop" },
      { id: "d-001", email: "doctor@medivault.com", password: "doctor123", role: "doctor", name: "Dr. Marcus Okafor", title: "Cardiologist", specialty: "Cardiology", experience: 14, rating: 4.8, fee: 180, available: true, avatar: "https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=300&w=300", phone: "+1 415 555 0101" },
      { id: "r-001", email: "reception@medivault.com", password: "reception123", role: "receptionist", name: "Priya Sharma", title: "Front Desk Lead", shift: "Morning", active: true, avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop", phone: "+1 415 555 0301" },
      { id: "p-001", email: "patient@medivault.com", password: "patient123", role: "patient", name: "Amelia Chen", title: "Patient", age: 32, gender: "Female", blood_group: "O+", phone: "+1 415 555 0198", avatar: "https://images.unsplash.com/photo-1611690061248-5f8f327e4551?w=200&h=200&fit=crop", last_visit: iso(addDays(today, -14)) },
    ];

    // Extra doctors / patients
    const extraDoctors = [
      { id: "d-002", email: "lina@medivault.com", role: "doctor", name: "Dr. Lina Petrov", title: "Neurologist", specialty: "Neurology", experience: 11, rating: 4.9, fee: 210, available: true, avatar: "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=300&w=300", phone: "+1 415 555 0102", password: "doctor123" },
      { id: "d-003", email: "sanjay@medivault.com", role: "doctor", name: "Dr. Sanjay Iyer", specialty: "Dermatology", experience: 9, rating: 4.6, fee: 140, available: true, avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop", phone: "+1 415 555 0103", password: "doctor123" },
      { id: "d-004", email: "noor@medivault.com", role: "doctor", name: "Dr. Noor Al-Sayed", specialty: "Pediatrics", experience: 16, rating: 4.9, fee: 160, available: false, avatar: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&h=300&fit=crop", phone: "+1 415 555 0104", password: "doctor123" },
      { id: "d-005", email: "ethan@medivault.com", role: "doctor", name: "Dr. Ethan Wright", specialty: "Orthopedics", experience: 18, rating: 4.7, fee: 200, available: true, avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=300&h=300&fit=crop", phone: "+1 415 555 0105", password: "doctor123" },
      { id: "d-006", email: "hana@medivault.com", role: "doctor", name: "Dr. Hana Takeda", specialty: "General Medicine", experience: 7, rating: 4.5, fee: 120, available: true, avatar: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=300&h=300&fit=crop", phone: "+1 415 555 0106", password: "doctor123" },
    ];

    const extraPatients = [
      { id: "p-002", email: "jordan@mail.com", role: "patient", name: "Jordan Kim", age: 41, gender: "Male", blood_group: "A-", phone: "+1 415 555 0199", password: "patient123" },
      { id: "p-003", email: "fatima@mail.com", role: "patient", name: "Fatima Rahman", age: 28, gender: "Female", blood_group: "B+", phone: "+1 415 555 0200", password: "patient123" },
      { id: "p-004", email: "luis@mail.com", role: "patient", name: "Luis Alvarez", age: 55, gender: "Male", blood_group: "AB+", phone: "+1 415 555 0201", password: "patient123" },
      { id: "p-005", email: "sofia@mail.com", role: "patient", name: "Sofia Rossi", age: 36, gender: "Female", blood_group: "O-", phone: "+1 415 555 0202", password: "patient123" },
    ];

    const allUsers = [...accounts, ...extraDoctors, ...extraPatients];
    for (const u of allUsers) {
      const { password, ...rest } = u;
      await User.upsert({ ...rest, email: rest.email.toLowerCase(), password_hash: await hash(password) });
    }
    console.log(`✓ Seeded ${allUsers.length} users`);

    // --- APPOINTMENTS ---
    const appts = [
      { id: "a-001", patient_id: "p-001", doctor_id: "d-001", date: iso(today), time: "10:30", status: "confirmed", reason: "Follow-up ECG review", token: "A-012", fee: 180 },
      { id: "a-002", patient_id: "p-002", doctor_id: "d-002", date: iso(today), time: "11:15", status: "confirmed", reason: "Migraine consultation", token: "A-013", fee: 210 },
      { id: "a-003", patient_id: "p-003", doctor_id: "d-001", date: iso(today), time: "14:00", status: "pending", reason: "Chest pain evaluation", token: "A-014", fee: 180 },
      { id: "a-004", patient_id: "p-004", doctor_id: "d-005", date: iso(addDays(today, 1)), time: "09:00", status: "confirmed", reason: "Knee pain", token: "A-021", fee: 200 },
      { id: "a-005", patient_id: "p-005", doctor_id: "d-003", date: iso(addDays(today, 2)), time: "15:30", status: "confirmed", reason: "Skin rash", token: "A-031", fee: 140 },
      { id: "a-006", patient_id: "p-001", doctor_id: "d-006", date: iso(addDays(today, -14)), time: "10:00", status: "completed", reason: "Annual check-up", token: "A-102", fee: 120 },
      { id: "a-007", patient_id: "p-001", doctor_id: "d-001", date: iso(addDays(today, -30)), time: "11:45", status: "completed", reason: "ECG baseline", token: "A-210", fee: 180 },
    ];
    for (const a of appts) await Appointment.upsert(a);
    console.log(`✓ Seeded ${appts.length} appointments`);

    // --- PRESCRIPTIONS ---
    const rx1 = await Prescription.upsert({ id: "pr-001", patient_id: "p-001", doctor_id: "d-001", date: iso(addDays(today, -14)), status: "ready", diagnosis: "Mild hypertension", notes: "Lifestyle changes + monitor BP daily." });
    const rx2 = await Prescription.upsert({ id: "pr-002", patient_id: "p-002", doctor_id: "d-002", date: iso(addDays(today, -10)), status: "filled", diagnosis: "Tension headache", notes: "Hydration, reduce screen time." });
    await Medicine.bulkCreate([
      { prescription_id: "pr-001", name: "Amlodipine 5mg", dosage: "1 tablet", frequency: "Once daily", duration: "30 days" },
      { prescription_id: "pr-001", name: "Vitamin D3 1000IU", dosage: "1 capsule", frequency: "Once daily", duration: "60 days" },
      { prescription_id: "pr-002", name: "Ibuprofen 400mg", dosage: "1 tablet", frequency: "As needed", duration: "7 days" },
    ], { ignoreDuplicates: true });
    console.log("✓ Seeded prescriptions + medicines");

    // --- QUEUE ---
    const queue = [
      { token: "A-010", patient_id: "p-002", doctor_id: "d-001", patient_name: "Ravi Desai", doctor_name: "Dr. Okafor", status: "done", waited_min: 22, date: iso(today) },
      { token: "A-011", patient_id: "p-003", doctor_id: "d-002", patient_name: "Elena Popov", doctor_name: "Dr. Petrov", status: "done", waited_min: 18, date: iso(today) },
      { token: "A-012", patient_id: "p-001", doctor_id: "d-001", patient_name: "Amelia Chen", doctor_name: "Dr. Okafor", status: "active", waited_min: 6, date: iso(today) },
      { token: "A-013", patient_id: "p-002", doctor_id: "d-002", patient_name: "Jordan Kim", doctor_name: "Dr. Petrov", status: "waiting", date: iso(today) },
      { token: "A-014", patient_id: "p-003", doctor_id: "d-001", patient_name: "Fatima Rahman", doctor_name: "Dr. Okafor", status: "waiting", date: iso(today) },
    ];
    if (reset) await QueueToken.destroy({ where: {} });
    await QueueToken.bulkCreate(queue, { ignoreDuplicates: true });
    console.log(`✓ Seeded ${queue.length} queue tokens`);

    // --- NOTIFICATIONS ---
    if (reset) await Notification.destroy({ where: {} });
    await Notification.bulkCreate([
      { user_id: "u-admin", title: "Monthly revenue report ready", body: "February revenue up 12.4% MoM.", type: "info", channel: "email" },
      { user_id: "d-001", title: "Appointment reminder", body: "Ms. Amelia Chen at 10:30 AM today.", type: "info", channel: "push" },
      { user_id: "r-001", title: "Queue at 8 patients", body: "Current token #A-012. Est. wait 22 min.", type: "info", channel: "push" },
      { user_id: "p-001", title: "Appointment confirmed", body: "Wed 10:30 AM with Dr. Okafor.", type: "success", channel: "email" },
      { user_id: "p-001", title: "Prescription ready", body: "Your prescription PR-4421 is available.", type: "success", channel: "sms" },
    ]);
    console.log("✓ Seeded notifications");

    console.log("\n🎉 Seed complete. Demo accounts:");
    console.log("   admin@medivault.com / admin123");
    console.log("   doctor@medivault.com / doctor123");
    console.log("   reception@medivault.com / reception123");
    console.log("   patient@medivault.com / patient123\n");
    process.exit(0);
  } catch (err) {
    console.error("✗ Seed failed:", err);
    process.exit(1);
  }
})();
