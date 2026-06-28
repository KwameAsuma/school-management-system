import { DataTypes } from "sequelize";

export default (sequelize) => {
  const AuditLog = sequelize.define(
    "AuditLog",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      userId: {
        type: DataTypes.UUID,
        allowNull: true,
      },
      userRole: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      toolName: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      inputData: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      outputData: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      wasBlocked: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      blockReason: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      ipAddress: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      timestamps: true,
      updatedAt: false,
    },
  );

  return AuditLog;
};
