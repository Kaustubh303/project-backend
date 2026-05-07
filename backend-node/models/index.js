const sequelize = require("../config/database");

const User = require("./User")(sequelize);
const Appointment = require("./Appointment")(sequelize);
const Prescription = require("./Prescription")(sequelize);
const Medicine = require("./Medicine")(sequelize);
const QueueToken = require("./QueueToken")(sequelize);
const Notification = require("./Notification")(sequelize);

// --- Associations ---
// Appointments belong to two users (patient + doctor)
User.hasMany(Appointment, { foreignKey: "patient_id", as: "patientAppointments" });
User.hasMany(Appointment, { foreignKey: "doctor_id", as: "doctorAppointments" });
Appointment.belongsTo(User, { foreignKey: "patient_id", as: "patient" });
Appointment.belongsTo(User, { foreignKey: "doctor_id", as: "doctor" });

// Prescriptions
User.hasMany(Prescription, { foreignKey: "patient_id", as: "patientPrescriptions" });
User.hasMany(Prescription, { foreignKey: "doctor_id", as: "doctorPrescriptions" });
Prescription.belongsTo(User, { foreignKey: "patient_id", as: "patient" });
Prescription.belongsTo(User, { foreignKey: "doctor_id", as: "doctor" });
Prescription.hasMany(Medicine, { foreignKey: "prescription_id", as: "medicines", onDelete: "CASCADE" });
Medicine.belongsTo(Prescription, { foreignKey: "prescription_id" });

// Queue
QueueToken.belongsTo(User, { foreignKey: "patient_id", as: "patient" });
QueueToken.belongsTo(User, { foreignKey: "doctor_id", as: "doctor" });

// Notifications
User.hasMany(Notification, { foreignKey: "user_id", as: "notifications" });
Notification.belongsTo(User, { foreignKey: "user_id" });

module.exports = {
  sequelize,
  User,
  Appointment,
  Prescription,
  Medicine,
  QueueToken,
  Notification,
};
