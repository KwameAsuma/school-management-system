/**
 * Tool Validator Middleware — Pre-Execution Validation
 *
 * PURPOSE:
 * Runs BEFORE tool execution (in middleware chain) to validate
 * that requested tools exist, inputs are valid, and user has permission.
 *
 * STAGE 7 ADDITIONS:
 * - Parse Claude's tool_use content blocks
 * - Check tool exists in ADMIN_TOOLS or PARENT_TOOLS based on user role
 * - Validate input JSON against schema
 * - Check role authorization (e.g., parents cannot see all students)
 * - Enforce rate limits per tool (e.g., export max 3/hour)
 * - Security checks (injection prevention, field validation)
 * - If invalid: return 400 with detailed error
 * - If valid: set req.toolCall = { name, input, isValid: true }, call next()
 *
 * MIDDLEWARE CHAIN POSITION:
 * Before aiController and toolExecutor
 *
 * EXPORTED:
 * - validateToolCall(req, res, next)
 */

// TODO: Validation logic in Stage 7
