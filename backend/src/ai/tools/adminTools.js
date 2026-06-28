/**
 * Admin AI Tools — School Management Functions
 *
 * PURPOSE:
 * Defines Claude tools for admin users — actions they can perform
 * through natural language without touching UI.
 *
 * STAGE 7 ADDITIONS:
 * Tool definitions include:
 * - create_student(firstName, lastName, grade, section) → Creates student
 * - update_student(studentId, fields) → Updates student record
 * - list_students(filters) → Queries students with grade/section filters
 * - create_announcement(title, content, audience) → Posts announcement
 * - export_students_excel(filters) → Generates Excel of students
 * - get_student_stats() → Analytics by grade/section
 * - manage_users(action, userData) → CRUD operations on user accounts
 * - view_audit_logs(filters) → Access admin audit trail
 *
 * VALIDATION:
 * - Each tool has strict input validation schemas
 * - Admins can only access their own school (multi-tenancy)
 * - Tool execution logged completely in AuditLog model
 *
 * EXPORTED:
 * - ADMIN_TOOLS array of tool definitions
 */

// TODO: Tool definitions in Stage 7
