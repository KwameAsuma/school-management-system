import { requireAuth } from "./auth.js";

export const requireAdmin = async (req, res, next) => {
  await requireAuth(req, res, () => {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Admin access required" });
    }
    next();
  });
};

export const requireParent = async (req, res, next) => {
  await requireAuth(req, res, () => {
    if (req.user.role !== "parent") {
      return res.status(403).json({ message: "Parent access required" });
    }
    next();
  });
};
