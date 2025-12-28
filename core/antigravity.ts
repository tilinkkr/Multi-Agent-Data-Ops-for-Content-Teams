import { writerAgent } from "../agents/writer_agent";
import { researcherAgent } from "../agents/researcher_agent";
import { factCheckerAgent } from "../agents/fact_checker_agent";
import { stylePolisherAgent } from "../agents/style_polisher_agent";
import { evaluatorAgent } from "../agents/evaluator_agent";
import { supabase } from "../lib/supabase";
import { randomUUID } from "crypto";

async function logAgent(
    runId: string,
    agent: string,
    input: string,
    output: string,
    status: string
) {
    try {
        await supabase.from("agent_logs").insert({
            run_id: runId,
            agent,
            input,
            output,
            status
        });
    } catch (error) {
        console.error(`Failed to log ${agent}:`, error);
    }
}

export async function antigravity(prd: string): Promise<{ blog: string; metrics: any }> {
    const runId = randomUUID();
    console.log(`[Antigravity] Starting Run: ${runId}`);
    console.log("[Antigravity] Received PRD");

    const facts = researcherAgent(prd);
    console.log("[Antigravity] Researcher completed");

    await logAgent(runId, "researcher", prd, facts.join("\n"), "SUCCESS");

    let draft = await writerAgent(`Allowed Facts:\n${facts.join("\n")}`);
    let check = factCheckerAgent(draft, facts);

    await logAgent(runId, "writer_v1", facts.join("\n"), draft, check.passed ? "SUCCESS" : "NEEDS_REVISION");

    let attempts = 0;
    const MAX_RETRIES = 2;

    while (!check.passed && attempts < MAX_RETRIES) {
        console.log(`[Antigravity] Rewrite attempt ${attempts + 1}`);
        const feedback = check.issues || [];
        await logAgent(runId, "fact_checker", draft, JSON.stringify(check), "FAILED");

        draft = await writerAgent(
            `Allowed Facts:\n${facts.join("\n")}`,
            feedback
        );
        check = factCheckerAgent(draft, facts);
        attempts++;

        await logAgent(runId, `writer_rewrite_${attempts}`, JSON.stringify(feedback), draft, check.passed ? "SUCCESS" : "RETRY_AGAIN");
    }

    await logAgent(runId, "fact_checker_final", draft, JSON.stringify(check), check.passed ? "SUCCESS" : "FAILED");

    if (!check.passed) {
        console.log("[Antigravity] Draft failed verification");
        return {
            blog: draft,
            metrics: {
                accuracyScore: 0,
                clarityScore: 0,
                retries: attempts,
                finalStatus: "FAILED"
            }
        };
    }

    console.log("[Antigravity] Draft verified");

    // ✨ Style comes ONLY after verification
    const finalBlog = stylePolisherAgent(draft);
    console.log("[Antigravity] Style-Polisher completed");

    await logAgent(runId, "style_polisher", draft, finalBlog, "SUCCESS");

    // 📊 Metrics & Scoring
    const metrics = evaluatorAgent(finalBlog, attempts);

    try {
        await supabase.from("run_metrics").insert({
            run_id: runId,
            accuracy_score: metrics.accuracyScore,
            clarity_score: metrics.clarityScore,
            retries: attempts,
            final_status: metrics.finalStatus
        });
        console.log("[Antigravity] Runs metrics saved");
    } catch (error) {
        console.error("[Antigravity] Failed to save metrics:", error);
    }

    return {
        blog: finalBlog,
        metrics: {
            accuracyScore: metrics.accuracyScore,
            clarityScore: metrics.clarityScore,
            retries: attempts,
            finalStatus: metrics.finalStatus
        }
    };
}
