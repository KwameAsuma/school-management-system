/**
 * Audit Logger Middleware — Compliance and Security Logging
 *
 * PURPOSE:
 * Logs ALL AI interactions to AuditLog table for:
 * - Compliance (FERPA, school policies)
 * - Security monitoring (detect misuse)
 * - Debugging (what AI did and why)
 * - Accountability (track teacher/parent actions via AI)
 *
 * STAGE 7 ADDITIONS:
 * - Hook into response cycle to capture:
 *   - req.user.userId, role
 *   - Tool name and input (what was requested)
 *   - Tool execution result (output data)
 *   - Was request blocked? Why? (from validator)
 *   - req.ip (source IP address)
 * - Create AuditLog record:
 *   { userId, userRole, toolName, inputData, outputData, wasBlocked, blockReason, ipAddress, createdAt }
 * - Never log sensitive data (passwords, etc.)
 * - Mask student names if needed for privacy
 *
 * EXPORTED:
 * - logAIAction(req, res, next)
 */

// TODO: Logging implementation in Stage 7
