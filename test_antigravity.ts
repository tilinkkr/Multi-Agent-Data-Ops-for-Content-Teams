import * as dotenv from "dotenv";
import * as path from "path";
import * as fs from "fs";
dotenv.config({ path: path.resolve(__dirname, ".env") });
import { antigravity } from "./core/antigravity";

const samplePRD = `
# AI Exam Prep Tool
An AI-powered platform that helps students revise faster
using smart summaries and practice questions.
`;

(async () => {
    try {
        const key = process.env.GEMINI_API_KEY;
        const status = "API Key loaded: " + (key ? "Yes (" + key.substring(0, 4) + "...)" : "No");
        console.log(status);
        fs.writeFileSync("test_output.log", status + "\n");

        const result = await antigravity(samplePRD);
        console.log(result.blog);
        console.log("Metrics:", result.metrics);
        fs.appendFileSync("test_output.log", "\nRESULT:\n" + result.blog);
        fs.appendFileSync("test_output.log", "\nMETRICS:\n" + JSON.stringify(result.metrics, null, 2));
    } catch (error) {
        console.error("Error executing antigravity:", error);
        fs.appendFileSync("test_output.log", "\nERROR:\n" + error);
    }
})();
