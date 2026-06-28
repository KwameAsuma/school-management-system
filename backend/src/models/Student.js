import { DataTypes } from "sequelize";

export default (sequelize) => {
  const Student = sequelize.define(
    "Student",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      studentCode: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
      },
      firstName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      lastName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      dateOfBirth: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      gender: {
        type: DataTypes.ENUM("male", "female", "other"),
        allowNull: true,
      },
      grade: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      section: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      enrollmentDate: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      status: {
        type: DataTypes.ENUM("active", "inactive", "graduated"),
        allowNull: false,
        defaultValue: "active",
      },
    },
    {
      timestamps: true,
      hooks: {
        beforeCreate: (student) => {
          const year = new Date().getFullYear();
          const randomCode = Math.floor(Math.random() * 10000)
            .toString()
            .padStart(4, "0");
          student.studentCode = `SCH${year}${randomCode}`;
        },
      },
    },
  );

  return Student;
};
