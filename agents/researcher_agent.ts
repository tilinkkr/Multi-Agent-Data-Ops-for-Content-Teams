/**
 * Researcher Agent Function
 *
 * Goal:
 * - Read the PRD
 * - Extract key facts and allowed claims
 *
 * Constraints:
 * - No external research
 * - No assumptions
 * - No rewriting
 */
export function researcherAgent(prd: string): string[] {
    // Split PRD into lines
    const lines = prd
        .split("\n")
        .map(line => line.trim())
        .filter(line => line.length > 0);

    // Treat each meaningful line as a "fact"
    const facts = lines.map(line => `FACT: ${line}`);

    return facts;
}
