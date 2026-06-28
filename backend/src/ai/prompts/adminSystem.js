/**
 * Admin System Prompt — Embed into Claude Instructions
 *
 * PURPOSE:
 * System prompt (instructions) Claude receives for admin conversations.
 * Defines Claude's personality, capabilities, constraints.
 *
 * STAGE 7 ADDITIONS:
 * - Role context: "You are a school admin assistant..."
 * - Available tools explanation
 * - When to use each tool (guidance)
 * - Safety constraints (don't delete users, budgets, etc.)
 * - Response format (markdown, JSON when applicable)
 * - Tone (professional, helpful, educational)
 * - Privacy reminders (FERPA compliance)
 * - Example interactions
 *
 * USAGE:
 * In aiController, when user.role === 'admin':
 *   messages[0] = { role: "user", content: ADMIN_SYSTEM_PROMPT + userInput }
 *
 * EXPORTED:
 * - ADMIN_SYSTEM_PROMPT string
 */

// TODO: System prompt composition in Stage 7
