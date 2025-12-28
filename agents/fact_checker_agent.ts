/**
 * Fact-Checker Agent
 *
 * Goal:
 * - Verify that the draft uses ONLY the allowed facts
 *
 * Output:
 * - { passed: true }
 * - { passed: false, issues: string[] }
 */
export function factCheckerAgent(
    draft: string,
    facts: string[]
): { passed: boolean; issues?: string[] } {

    const issues: string[] = [];

    for (const line of draft.split("\n")) {
        const trimmed = line.trim();

        // Skip empty or generic lines
        if (
            trimmed.length === 0 ||
            trimmed.startsWith("Title:") ||
            trimmed.startsWith("Hello") ||
            trimmed.startsWith("We believe") ||
            trimmed.startsWith("As always") ||
            trimmed.startsWith("Stay tuned") ||
            trimmed.startsWith("RAW_DRAFT:") ||
            trimmed.startsWith("Allowed Facts:") ||
            trimmed.startsWith("Corrections:")
        ) {
            continue;
        }

        // Check if line exists in facts
        const supported = facts.some(fact =>
            trimmed.includes(fact.replace("FACT: ", ""))
        );

        if (!supported) {
            issues.push(`Unsupported claim: "${trimmed}"`);
        }
    }

    if (issues.length > 0) {
        return { passed: false, issues };
    }

    return { passed: true };
}
