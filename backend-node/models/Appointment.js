const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define(
    "Appointment",
    {
      id: { type: DataTypes.STRING(40), primaryKey: true },
      patient_id: { type: DataTypes.STRING(40), allowNull: false },
      doctor_id: { type: DataTypes.STRING(40), allowNull: false },
      date: { type: DataTypes.DATEONLY, allowNull: false },
      time: { type: DataTypes.STRING(5), allowNull: false }, // HH:mm
      status: {
        type: DataTypes.ENUM("pending", "confirmed", "completed", "cancelled"),
        defaultValue: "confirmed",
      },
      reason: { type: DataTypes.STRING(255) },
      token: { type: DataTypes.STRING(20) },
      fee: { type: DataTypes.DECIMAL(10, 2) },
    },
    {
      tableName: "appointments",
      indexes: [
        { fields: ["patient_id"] },
        { fields: ["doctor_id"] },
        { fields: ["date"] },
        { fields: ["status"] },
      ],
    }
  );
