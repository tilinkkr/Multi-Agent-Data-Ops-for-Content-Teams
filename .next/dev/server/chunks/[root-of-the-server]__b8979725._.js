module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/agents/writer_agent.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "writerAgent",
    ()=>writerAgent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@google/generative-ai/dist/index.mjs [app-route] (ecmascript)");
;
const genAI = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GoogleGenerativeAI"](process.env.GEMINI_API_KEY);
async function writerAgent(factsText, feedback) {
    const feedbackSection = feedback && feedback.length > 0 ? `Corrections required:\n${feedback.join("\n")}` : "";
    const prompt = `
You are a factual content generator.

STRICT RULES:
- Use ONLY the facts provided below
- Do NOT add new information
- Do NOT add greetings or conclusions
- Output ONLY raw factual content

FACTS:
${factsText}

${feedbackSection}
`;
    const model = genAI.getGenerativeModel({
        model: "gemini-flash-latest"
    });
    const result = await model.generateContent(prompt);
    const response = result.response.text();
    return `RAW_DRAFT:\n${response.trim()}`;
}
}),
"[project]/agents/researcher_agent.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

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
 */ __turbopack_context__.s([
    "researcherAgent",
    ()=>researcherAgent
]);
function researcherAgent(prd) {
    // Split PRD into lines
    const lines = prd.split("\n").map((line)=>line.trim()).filter((line)=>line.length > 0);
    // Treat each meaningful line as a "fact"
    const facts = lines.map((line)=>`FACT: ${line}`);
    return facts;
}
}),
"[project]/agents/fact_checker_agent.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Fact-Checker Agent
 *
 * Goal:
 * - Verify that the draft uses ONLY the allowed facts
 *
 * Output:
 * - { passed: true }
 * - { passed: false, issues: string[] }
 */ __turbopack_context__.s([
    "factCheckerAgent",
    ()=>factCheckerAgent
]);
function factCheckerAgent(draft, facts) {
    const issues = [];
    for (const line of draft.split("\n")){
        const trimmed = line.trim();
        // Skip empty or generic lines
        if (trimmed.length === 0 || trimmed.startsWith("Title:") || trimmed.startsWith("Hello") || trimmed.startsWith("We believe") || trimmed.startsWith("As always") || trimmed.startsWith("Stay tuned") || trimmed.startsWith("RAW_DRAFT:") || trimmed.startsWith("Allowed Facts:") || trimmed.startsWith("Corrections:")) {
            continue;
        }
        // Check if line exists in facts
        const supported = facts.some((fact)=>trimmed.includes(fact.replace("FACT: ", "")));
        if (!supported) {
            issues.push(`Unsupported claim: "${trimmed}"`);
        }
    }
    if (issues.length > 0) {
        return {
            passed: false,
            issues
        };
    }
    return {
        passed: true
    };
}
}),
"[project]/agents/style_polisher_agent.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Style-Polisher Agent
 *
 * Goal:
 * - Improve tone and readability
 * - Do NOT change facts
 * - Do NOT add new claims
 */ __turbopack_context__.s([
    "stylePolisherAgent",
    ()=>stylePolisherAgent
]);
function stylePolisherAgent(rawDraft) {
    return `
Title: Product Update

Hello everyone,

${rawDraft.replace("RAW_DRAFT:", "").trim()}

We hope this update gives you a clear understanding of what we are building.
Thank you for your continued support.

— The Team
`.trim();
}
}),
"[project]/agents/evaluator_agent.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "evaluatorAgent",
    ()=>evaluatorAgent
]);
function evaluatorAgent(finalText, retries) {
    // Simple deterministic scoring for now
    const accuracyScore = retries === 0 ? 10 : Math.max(7, 10 - retries);
    const clarityScore = finalText.length > 200 ? 9 : 7;
    return {
        accuracyScore,
        clarityScore,
        finalStatus: "SUCCESS"
    };
}
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/os [external] (os, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[project]/lib/supabase.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "supabase",
    ()=>supabase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dotenv$2f$config$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/dotenv/config.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-route] (ecmascript) <locals>");
;
;
const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);
}),
"[project]/core/antigravity.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "antigravity",
    ()=>antigravity
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agents$2f$writer_agent$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agents/writer_agent.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agents$2f$researcher_agent$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agents/researcher_agent.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agents$2f$fact_checker_agent$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agents/fact_checker_agent.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agents$2f$style_polisher_agent$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agents/style_polisher_agent.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agents$2f$evaluator_agent$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agents/evaluator_agent.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/supabase.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
;
;
;
;
;
;
;
async function logAgent(runId, agent, input, output, status) {
    try {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabase"].from("agent_logs").insert({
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
async function antigravity(prd) {
    const runId = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["randomUUID"])();
    console.log(`[Antigravity] Starting Run: ${runId}`);
    console.log("[Antigravity] Received PRD");
    const facts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agents$2f$researcher_agent$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["researcherAgent"])(prd);
    console.log("[Antigravity] Researcher completed");
    await logAgent(runId, "researcher", prd, facts.join("\n"), "SUCCESS");
    let draft = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$agents$2f$writer_agent$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["writerAgent"])(`Allowed Facts:\n${facts.join("\n")}`);
    let check = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agents$2f$fact_checker_agent$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["factCheckerAgent"])(draft, facts);
    await logAgent(runId, "writer_v1", facts.join("\n"), draft, check.passed ? "SUCCESS" : "NEEDS_REVISION");
    let attempts = 0;
    const MAX_RETRIES = 2;
    while(!check.passed && attempts < MAX_RETRIES){
        console.log(`[Antigravity] Rewrite attempt ${attempts + 1}`);
        const feedback = check.issues || [];
        await logAgent(runId, "fact_checker", draft, JSON.stringify(check), "FAILED");
        draft = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$agents$2f$writer_agent$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["writerAgent"])(`Allowed Facts:\n${facts.join("\n")}`, feedback);
        check = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agents$2f$fact_checker_agent$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["factCheckerAgent"])(draft, facts);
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
    const finalBlog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agents$2f$style_polisher_agent$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stylePolisherAgent"])(draft);
    console.log("[Antigravity] Style-Polisher completed");
    await logAgent(runId, "style_polisher", draft, finalBlog, "SUCCESS");
    // 📊 Metrics & Scoring
    const metrics = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agents$2f$evaluator_agent$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["evaluatorAgent"])(finalBlog, attempts);
    try {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabase"].from("run_metrics").insert({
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
}),
"[project]/app/api/generate/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$core$2f$antigravity$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/core/antigravity.ts [app-route] (ecmascript)");
;
;
async function POST(req) {
    try {
        const { prd } = await req.json();
        if (!prd) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "PRD is required"
            }, {
                status: 400
            });
        }
        const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$core$2f$antigravity$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["antigravity"])(prd);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(result);
    } catch (error) {
        console.error("API Error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Internal Server Error",
            details: error.message
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__b8979725._.js.map