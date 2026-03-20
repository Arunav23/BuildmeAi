import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function aiRewriteResume(content: string, jobTitle?: string): Promise<string> {
  const systemPrompt = `You are an expert resume writer. Rewrite the following resume content to be more professional, impactful, and ATS-friendly.${jobTitle ? ` Optimize for the role: ${jobTitle}.` : ""} 
Rules:
- Use strong action verbs
- Quantify achievements where possible
- Keep it concise and scannable
- Use professional tone
- Optimize for ATS keyword matching
Return the rewritten content in the same JSON structure.`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: content },
    ],
    temperature: 0.7,
    max_tokens: 2000,
  });

  return response.choices[0]?.message?.content || content;
}

export async function aiScoreResume(content: string): Promise<{
  score: number;
  suggestions: string[];
  keywords: string[];
}> {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `You are an ATS (Applicant Tracking System) expert. Analyze the resume and provide:
1. An ATS compatibility score (0-100)
2. Specific suggestions for improvement
3. Missing keywords that should be added

Return JSON format:
{"score": number, "suggestions": ["..."], "keywords": ["..."]}`,
      },
      { role: "user", content: content },
    ],
    temperature: 0.3,
    max_tokens: 1000,
    response_format: { type: "json_object" },
  });

  try {
    return JSON.parse(response.choices[0]?.message?.content || '{"score":0,"suggestions":[],"keywords":[]}');
  } catch {
    return { score: 0, suggestions: ["Unable to analyze resume"], keywords: [] };
  }
}

export async function aiEnhanceBulletPoints(bullets: string[]): Promise<string[]> {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `You are a resume bullet point optimizer. Transform each bullet point to be:
- Impact-driven with measurable results
- Starting with a strong action verb
- Concise (under 2 lines)
- ATS-friendly with industry keywords
Return a JSON array of enhanced bullet points.`,
      },
      { role: "user", content: JSON.stringify(bullets) },
    ],
    temperature: 0.6,
    max_tokens: 1000,
    response_format: { type: "json_object" },
  });

  try {
    const result = JSON.parse(response.choices[0]?.message?.content || "{}");
    return result.bullets || bullets;
  } catch {
    return bullets;
  }
}

export async function aiGenerateWhyHireMe(content: string, jobTitle: string): Promise<string> {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `Based on the resume content, write a compelling "Why Hire Me" section for the role of ${jobTitle}. 
Keep it 3-4 sentences, highlighting unique value proposition, key strengths, and cultural fit. Be specific and authentic.`,
      },
      { role: "user", content: content },
    ],
    temperature: 0.7,
    max_tokens: 300,
  });

  return response.choices[0]?.message?.content || "";
}

export async function aiSuggestSections(currentSections: string[], jobTitle: string): Promise<string[]> {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `Given the current resume sections and target job title, suggest additional sections that would strengthen the resume. 
Return a JSON object with a "sections" array of section name suggestions.`,
      },
      {
        role: "user",
        content: JSON.stringify({ currentSections, jobTitle }),
      },
    ],
    temperature: 0.5,
    max_tokens: 500,
    response_format: { type: "json_object" },
  });

  try {
    const result = JSON.parse(response.choices[0]?.message?.content || "{}");
    return result.sections || [];
  } catch {
    return [];
  }
}

export async function aiImproveGrammar(text: string): Promise<string> {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: "Fix grammar, spelling, and punctuation errors. Improve sentence structure while maintaining the original meaning. Return only the corrected text.",
      },
      { role: "user", content: text },
    ],
    temperature: 0.2,
    max_tokens: 1000,
  });

  return response.choices[0]?.message?.content || text;
}

export async function aiCustomizeForJob(content: string, jobDescription: string): Promise<string> {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `You are a resume optimization expert. Customize the resume to better match the given job description.
- Align skills and experiences with job requirements
- Add relevant keywords from the job description
- Reorder sections for maximum impact
- Maintain truthfulness - only enhance, don't fabricate
Return the optimized resume content in the same JSON structure.`,
      },
      {
        role: "user",
        content: JSON.stringify({ resume: content, jobDescription }),
      },
    ],
    temperature: 0.6,
    max_tokens: 2000,
  });

  return response.choices[0]?.message?.content || content;
}

export default openai;
