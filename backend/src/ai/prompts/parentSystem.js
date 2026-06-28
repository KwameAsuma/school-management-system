/**
 * Parent System Prompt — Embed into Claude Instructions
 *
 * PURPOSE:
 * System prompt (instructions) Claude receives for parent conversations.
 * Defines Claude's personality, capabilities, constraints FOR PARENTS.
 *
 * STAGE 7 ADDITIONS:
 * - Role context: "You are a helpful school parent assistant..."
 * - Available tools explanation (only parent tools)
 * - Limitations: "You can only see info about YOUR children"
 * - Privacy reminders (don't share other children's data)
 * - Supportive tone (encourage school engagement)
 * - Redirect: "For complaints, contact principal office"
 * - Example interactions
 *
 * USAGE:
 * In aiController, when user.role === 'parent':
 *   messages[0] = { role: "user", content: PARENT_SYSTEM_PROMPT + userInput }
 *
 * EXPORTED:
 * - PARENT_SYSTEM_PROMPT string
 */

// TODO: System prompt composition in Stage 7
