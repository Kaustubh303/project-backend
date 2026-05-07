const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define(
    "Prescription",
    {
      id: { type: DataTypes.STRING(40), primaryKey: true },
      patient_id: { type: DataTypes.STRING(40), allowNull: false },
      doctor_id: { type: DataTypes.STRING(40), allowNull: false },
      date: { type: DataTypes.DATEONLY, allowNull: false },
      status: {
        type: DataTypes.ENUM("ready", "filled"),
        defaultValue: "ready",
      },
      diagnosis: { type: DataTypes.STRING(255), allowNull: false },
      notes: { type: DataTypes.TEXT },
    },
    {
      tableName: "prescriptions",
      indexes: [{ fields: ["patient_id"] }, { fields: ["doctor_id"] }],
    }
  );
