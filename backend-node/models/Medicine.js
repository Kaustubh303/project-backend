const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define(
    "Medicine",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      prescription_id: { type: DataTypes.STRING(40), allowNull: false },
      name: { type: DataTypes.STRING(120), allowNull: false },
      dosage: { type: DataTypes.STRING(60) },
      frequency: { type: DataTypes.STRING(60) },
      duration: { type: DataTypes.STRING(60) },
    },
    { tableName: "prescription_medicines" }
  );
