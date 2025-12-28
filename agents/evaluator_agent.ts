export function evaluatorAgent(
    finalText: string,
    retries: number
) {
    // Simple deterministic scoring for now
    const accuracyScore = retries === 0 ? 10 : Math.max(7, 10 - retries);
    const clarityScore = finalText.length > 200 ? 9 : 7;

    return {
        accuracyScore,
        clarityScore,
        finalStatus: "SUCCESS"
    };
}
