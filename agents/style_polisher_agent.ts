/**
 * Style-Polisher Agent
 *
 * Goal:
 * - Improve tone and readability
 * - Do NOT change facts
 * - Do NOT add new claims
 */
export function stylePolisherAgent(rawDraft: string): string {
    return `
Title: Product Update

Hello everyone,

${rawDraft.replace("RAW_DRAFT:", "").trim()}

We hope this update gives you a clear understanding of what we are building.
Thank you for your continued support.

— The Team
`.trim();
}
