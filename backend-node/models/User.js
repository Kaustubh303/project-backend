const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define(
    "User",
    {
      id: {
        type: DataTypes.STRING(40),
        primaryKey: true,
      },
      email: { type: DataTypes.STRING(120), allowNull: false, unique: true },
      password_hash: { type: DataTypes.STRING(255), allowNull: false },
      role: {
        type: DataTypes.ENUM("admin", "doctor", "receptionist", "patient"),
        allowNull: false,
      },
      name: { type: DataTypes.STRING(120), allowNull: false },
      phone: { type: DataTypes.STRING(40) },
      avatar: { type: DataTypes.STRING(500) },
      title: { type: DataTypes.STRING(120) },

      // Doctor fields
      specialty: { type: DataTypes.STRING(80) },
      experience: { type: DataTypes.INTEGER },
      rating: { type: DataTypes.DECIMAL(3, 2) },
      fee: { type: DataTypes.DECIMAL(10, 2) },
      available: { type: DataTypes.BOOLEAN, defaultValue: true },

      // Patient fields
      age: { type: DataTypes.INTEGER },
      gender: { type: DataTypes.ENUM("Female", "Male", "Other") },
      blood_group: { type: DataTypes.STRING(5) },
      dob: { type: DataTypes.DATEONLY },
      address: { type: DataTypes.TEXT },
      allergies: { type: DataTypes.TEXT },
      emergency_contact: { type: DataTypes.STRING(120) },
      last_visit: { type: DataTypes.DATEONLY },

      // Receptionist fields
      shift: { type: DataTypes.ENUM("Morning", "Evening", "Night") },
      active: { type: DataTypes.BOOLEAN, defaultValue: true },
    },
    {
      tableName: "users",
      indexes: [{ fields: ["role"] }, { fields: ["email"] }],
    }
  );
