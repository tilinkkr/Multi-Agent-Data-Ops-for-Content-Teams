/**
 * Writer Agent Function
 * 
 * Goal: Create a blog draft from a PRD.
 * Constraints: No research, No styling, No fact checking.
 */

export function writerAgent(
  prd: string,
  feedback?: string[]
): string {
  // Feedback handling
  const feedbackSection = feedback && feedback.length > 0
    ? `\n\nCorrections Required:\n${feedback.join("\n")}\n\nIMPORTANT: 
Remove unsupported text and rewrite using ONLY allowed facts.\n`
    : "";

  // Simple heuristic: Use the first line as a potential topic/title source
  const prdLines = prd.trim().split('\n');
  const topic = prdLines.length > 0 ? prdLines[0].replace(/^#+\s*/, '') : 'New Update';

  // Construct the blog draft
  const blogDraft = `
Title: Excited to Announce ${topic}

Hello everyone,

We are thrilled to share some updates regarding ${topic}. Below are the details of what we are working on:

${prd}
${feedbackSection}

We believe these changes will add value and improve your experience. 
As always, we prioritize shipping quickly and iterating based on your feedback.

Stay tuned for more!
`;

  return blogDraft.trim();
}
