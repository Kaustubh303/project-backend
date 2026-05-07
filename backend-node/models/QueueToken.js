const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define(
    "QueueToken",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      token: { type: DataTypes.STRING(20), allowNull: false },
      patient_id: { type: DataTypes.STRING(40), allowNull: false },
      doctor_id: { type: DataTypes.STRING(40), allowNull: false },
      patient_name: { type: DataTypes.STRING(120) },
      doctor_name: { type: DataTypes.STRING(120) },
      status: {
        type: DataTypes.ENUM("waiting", "active", "done"),
        defaultValue: "waiting",
      },
      waited_min: { type: DataTypes.INTEGER, defaultValue: 0 },
      date: { type: DataTypes.DATEONLY, allowNull: false },
    },
    {
      tableName: "queue_tokens",
      indexes: [{ fields: ["date"] }, { fields: ["status"] }],
    }
  );
