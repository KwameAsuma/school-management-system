import sequelize from "../config/database.js";
import UserModel from "./User.js";
import StudentModel from "./Student.js";
import ParentModel from "./Parent.js";
import AnnouncementModel from "./Announcement.js";
import AuditLogModel from "./AuditLog.js";

// Initialize models
const User = UserModel(sequelize);
const Student = StudentModel(sequelize);
const Parent = ParentModel(sequelize);
const Announcement = AnnouncementModel(sequelize);
const AuditLog = AuditLogModel(sequelize);

// Define associations
User.hasMany(Parent, { foreignKey: "userId", onDelete: "CASCADE" });
Parent.belongsTo(User, { foreignKey: "userId" });

Student.hasMany(Parent, {
  foreignKey: "studentId",
  onDelete: "CASCADE",
  as: "Parents",
});
Parent.belongsTo(Student, { foreignKey: "studentId" });

User.hasMany(Announcement, { foreignKey: "createdBy", onDelete: "SET NULL" });
Announcement.belongsTo(User, { foreignKey: "createdBy", as: "author" });

export { sequelize, User, Student, Parent, Announcement, AuditLog };
