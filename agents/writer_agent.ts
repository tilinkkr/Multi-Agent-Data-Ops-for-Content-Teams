import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

/**
 * Writer Agent (Gemini-powered, factual only)
 */
export async function writerAgent(
  factsText: string,
  feedback?: string[]
): Promise<string> {

  const feedbackSection =
    feedback && feedback.length > 0
      ? `Corrections required:\n${feedback.join("\n")}`
      : "";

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

  const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

  const result = await model.generateContent(prompt);
  const response = result.response.text();

  return `RAW_DRAFT:\n${response.trim()}`;
}
