import { writerAgent } from "../agents/writer_agent";
import { researcherAgent } from "../agents/researcher_agent";
import { factCheckerAgent } from "../agents/fact_checker_agent";

export function antigravity(prd: string): string {
    console.log("[Antigravity] Received PRD");

    const facts = researcherAgent(prd);
    console.log("[Antigravity] Researcher Agent completed");

    let draft = writerAgent(`Allowed Facts:\n${facts.join("\n")}`);
    console.log("[Antigravity] Writer Agent completed");

    let check = factCheckerAgent(draft, facts);

    let attempts = 0;
    const MAX_RETRIES = 2;

    while (!check.passed && attempts < MAX_RETRIES) {
        console.log(`[Antigravity] Rewrite attempt ${attempts + 1}`);

        draft = writerAgent(
            `Allowed Facts:\n${facts.join("\n")}`,
            check.issues
        );

        check = factCheckerAgent(draft, facts);
        attempts++;
    }

    if (!check.passed) {
        console.log("[Antigravity] Final draft still failed checks");
    } else {
        console.log("[Antigravity] Draft PASSED after corrections");
    }

    return draft;
}
