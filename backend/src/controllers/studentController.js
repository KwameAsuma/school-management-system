import { Student, Parent } from "../models/index.js";
import ExcelJS from "exceljs";
import { Op } from "sequelize";

// GET /api/students
export const getStudents = async (req, res, next) => {
  try {
    const {
      grade,
      section,
      status = "active",
      search,
      page = 1,
      limit = 20,
    } = req.query;

    const offset = (parseInt(page) - 1) * parseInt(limit);

    const where = {};
    if (grade) where.grade = grade;
    if (section) where.section = section;
    if (status) where.status = status;

    if (search) {
      where[Op.or] = [
        { firstName: { [Op.iLike]: `%${search}%` } },
        { lastName: { [Op.iLike]: `%${search}%` } },
        { studentCode: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const { count, rows } = await Student.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset,
      order: [["createdAt", "DESC"]],
    });

    const totalPages = Math.ceil(count / parseInt(limit));

    return res.status(200).json({
      students: rows,
      total: count,
      page: parseInt(page),
      totalPages,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/students/:id
export const getStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    const student = await Student.findOne({
      where: {
        [Op.or]: [{ id }, { studentCode: id }],
      },
      include: [
        {
          association: "Parents",
          attributes: ["id", "relationship", "phone"],
        },
      ],
    });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json(student);
  } catch (error) {
    next(error);
  }
};

// POST /api/students
export const createStudent = async (req, res, next) => {
  try {
    const { firstName, lastName, dateOfBirth, gender, grade, section } =
      req.body;

    if (!firstName || !lastName || !grade) {
      return res.status(400).json({
        message: "firstName, lastName, and grade are required",
      });
    }

    const student = await Student.create({
      firstName,
      lastName,
      dateOfBirth,
      gender,
      grade,
      section,
    });

    return res.status(201).json(student);
  } catch (error) {
    next(error);
  }
};

// PUT /api/students/:id
export const updateStudent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Prevent updating studentCode or id
    delete updates.studentCode;
    delete updates.id;

    const student = await Student.findByPk(id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    await student.update(updates);

    return res.status(200).json(student);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/students/:id
export const deleteStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    const student = await Student.findByPk(id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Soft delete
    await student.update({ status: "inactive" });

    return res.status(200).json({ message: "Student deactivated" });
  } catch (error) {
    next(error);
  }
};

// GET /api/export/students
export const exportStudents = async (req, res, next) => {
  try {
    const { grade, section, status = "active", search } = req.query;

    const where = {};
    if (grade) where.grade = grade;
    if (section) where.section = section;
    if (status) where.status = status;

    if (search) {
      where[Op.or] = [
        { firstName: { [Op.iLike]: `%${search}%` } },
        { lastName: { [Op.iLike]: `%${search}%` } },
        { studentCode: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const students = await Student.findAll({
      where,
      order: [["studentCode", "ASC"]],
    });

    // Create workbook
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Students");

    // Add headers
    worksheet.columns = [
      { header: "Student Code", key: "studentCode", width: 15 },
      { header: "First Name", key: "firstName", width: 15 },
      { header: "Last Name", key: "lastName", width: 15 },
      { header: "Grade", key: "grade", width: 10 },
      { header: "Section", key: "section", width: 10 },
      { header: "Status", key: "status", width: 12 },
      { header: "Enrollment Date", key: "enrollmentDate", width: 15 },
    ];

    // Add data rows
    students.forEach((student) => {
      worksheet.addRow({
        studentCode: student.studentCode,
        firstName: student.firstName,
        lastName: student.lastName,
        grade: student.grade,
        section: student.section || "N/A",
        status: student.status,
        enrollmentDate: student.enrollmentDate.toISOString().split("T")[0],
      });
    });

    // Style header row
    worksheet.getRow(1).font = { bold: true };
    worksheet.getRow(1).fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FFD3D3D3" },
    };

    // Generate file
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="students-${Date.now()}.xlsx"`,
    );

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    next(error);
  }
};
