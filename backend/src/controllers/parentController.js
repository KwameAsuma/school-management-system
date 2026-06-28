import { Parent, Student } from "../models/index.js";

// GET /api/parents/my-children
export const getMyChildren = async (req, res, next) => {
  try {
    const parentRecords = await Parent.findAll({
      where: { userId: req.user.userId },
      include: [
        {
          model: Student,
          attributes: [
            "id",
            "studentCode",
            "firstName",
            "lastName",
            "grade",
            "section",
            "status",
            "enrollmentDate",
          ],
        },
      ],
    });

    const children = parentRecords.map((p) => p.Student);

    return res.status(200).json({ children });
  } catch (error) {
    next(error);
  }
};
