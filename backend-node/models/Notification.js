const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define(
    "Notification",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      user_id: { type: DataTypes.STRING(40), allowNull: false },
      title: { type: DataTypes.STRING(255), allowNull: false },
      body: { type: DataTypes.TEXT },
      type: {
        type: DataTypes.ENUM("info", "success", "warning"),
        defaultValue: "info",
      },
      channel: {
        type: DataTypes.ENUM("email", "sms", "push"),
        defaultValue: "push",
      },
      is_read: { type: DataTypes.BOOLEAN, defaultValue: false },
    },
    {
      tableName: "notifications",
      indexes: [{ fields: ["user_id"] }, { fields: ["is_read"] }],
    }
  );
