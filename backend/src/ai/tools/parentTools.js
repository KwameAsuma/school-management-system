/**
 * Parent AI Tools — Child Information and School Features
 *
 * PURPOSE:
 * Defines Claude tools for parent users — read-only and
 * communication actions specific to their children.
 *
 * STAGE 7 ADDITIONS:
 * Tool definitions include:
 * - get_my_children() → Lists children they're linked to
 * - get_child_details(childId) → Grade, enrollment, status
 * - list_announcements(filters) → Get school announcements
 * - view_child_announcements(childId) → Announcements about child
 * - send_message_to_school(subject, message) → Communication
 * - check_attendance(childId, dateRange) → If available
 * - get_homework_updates(childId) → If available
 *
 * SECURITY:
 * - Parents can ONLY access their own children (enforced in executor)
 * - Read-only tools, no school data modification
 * - All requests logged to AuditLog for compliance
 *
 * EXPORTED:
 * - PARENT_TOOLS array of tool definitions
 */

// TODO: Tool definitions in Stage 7
