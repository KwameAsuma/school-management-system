import { User, Student, Parent, sequelize } from "../models/index.js";
import { config } from "../config/environment.js";

const seed = async () => {
  try {
    console.log("🌱 Starting database seed...");

    // Sync models
    await sequelize.sync({ force: config.NODE_ENV === "development" });
    console.log("✅ Database synced");

    // Create admin user
    const admin = await User.create({
      email: "admin@school.com",
      passwordHash: "Admin@1234",
      role: "admin",
      firstName: "School",
      lastName: "Admin",
      isActive: true,
    });
    console.log("✅ Admin user created:", admin.email);

    // Create parent user
    const parent = await User.create({
      email: "parent@school.com",
      passwordHash: "Parent@1234",
      role: "parent",
      firstName: "Test",
      lastName: "Parent",
      isActive: true,
    });
    console.log("✅ Parent user created:", parent.email);

    // Create student
    const year = new Date().getFullYear();
    const randomCode = Math.floor(Math.random() * 10000)
      .toString()
      .padStart(4, "0");
    const studentCode = `SCH${year}${randomCode}`;

    const student = await Student.create({
      studentCode,
      firstName: "Test",
      lastName: "Student",
      grade: "3",
      section: "A",
      gender: "male",
      dateOfBirth: new Date("2015-06-15"),
    });
    console.log("✅ Student created:", student.studentCode);

    // Link parent to student
    await Parent.create({
      userId: parent.id,
      studentId: student.id,
      relationship: "father",
      phone: "+1-555-0123",
    });
    console.log("✅ Parent linked to student");

    console.log(`
╔════════════════════════════════════════════════════════╗
║  🎉 DATABASE SEEDING COMPLETE                          ║
╠════════════════════════════════════════════════════════╣
║  Admin Email: admin@school.com                         ║
║  Admin Password: Admin@1234                            ║
║                                                        ║
║  Parent Email: parent@school.com                       ║
║  Parent Password: Parent@1234                          ║
║                                                        ║
║  Student Code: ${student.studentCode}                           ║
║  Student: ${student.firstName} ${student.lastName}                                  ║
╚════════════════════════════════════════════════════════╝
    `);

    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
    console.error(error);
    process.exit(1);
  }
};

seed();
