import { Announcement, User } from "../models/index.js";
import { Op } from "sequelize";

// GET /api/announcements
export const getAnnouncements = async (req, res, next) => {
  try {
    const where = {};

    // Parents see only active announcements for 'all' or 'parents'
    if (req.user.role === "parent") {
      where.isActive = true;
      where.targetAudience = { [Op.in]: ["all", "parents"] };
    }
    // Admins see all announcements (including inactive for management)

    const announcements = await Announcement.findAndCountAll({
      where,
      include: [
        {
          model: User,
          as: "author",
          attributes: ["id", "firstName", "lastName", "email"],
        },
      ],
      order: [["publishedAt", "DESC"]],
    });

    return res.status(200).json({
      announcements: announcements.rows,
      total: announcements.count,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/announcements
export const createAnnouncement = async (req, res, next) => {
  try {
    const { title, content, category, targetAudience, expiresAt } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        message: "title and content are required",
      });
    }

    const announcement = await Announcement.create({
      title,
      content,
      category,
      targetAudience: targetAudience || "all",
      expiresAt,
      createdBy: req.user.userId,
    });

    const createdWithAuthor = await Announcement.findByPk(announcement.id, {
      include: [
        {
          model: User,
          as: "author",
          attributes: ["id", "firstName", "lastName", "email"],
        },
      ],
    });

    return res.status(201).json(createdWithAuthor);
  } catch (error) {
    next(error);
  }
};

// PUT /api/announcements/:id
export const updateAnnouncement = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const announcement = await Announcement.findByPk(id);

    if (!announcement) {
      return res.status(404).json({ message: "Announcement not found" });
    }

    await announcement.update(updates);

    const updated = await Announcement.findByPk(id, {
      include: [
        {
          model: User,
          as: "author",
          attributes: ["id", "firstName", "lastName", "email"],
        },
      ],
    });

    return res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
};

// PATCH /api/announcements/:id/toggle
export const toggleAnnouncement = async (req, res, next) => {
  try {
    const { id } = req.params;

    const announcement = await Announcement.findByPk(id);

    if (!announcement) {
      return res.status(404).json({ message: "Announcement not found" });
    }

    await announcement.update({
      isActive: !announcement.isActive,
    });

    const updated = await Announcement.findByPk(id, {
      include: [
        {
          model: User,
          as: "author",
          attributes: ["id", "firstName", "lastName", "email"],
        },
      ],
    });

    return res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
};
