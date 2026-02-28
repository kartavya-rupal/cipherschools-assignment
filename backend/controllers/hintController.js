import OpenAI from "openai";

export const generateHint = async (req, res) => {
    const { question, userQuery } = req.body;

    if (!question) {
        return res.status(400).json({ error: "Question is required" });
    }

    if (!process.env.GROQ_API_KEY) {
        return res.status(500).json({
            error: "Groq API key not configured",
        });
    }

    try {
        const client = new OpenAI({
            apiKey: process.env.GROQ_API_KEY,
            baseURL: "https://api.groq.com/openai/v1",
        });

        const prompt = `
You are an SQL tutor helping a student practice.

CRITICAL RULES (MUST FOLLOW):
- DO NOT write any SQL query.
- DO NOT write partial SQL.
- DO NOT show clause order.
- DO NOT use examples like SELECT *, FROM table, etc.
- DO NOT use code formatting.
- DO NOT provide the exact answer structure.
- Do NOT mention table names explicitly unless necessary.
- Give only conceptual guidance.

Your goal is to help the student THINK, not give them the answer.

Instead:
- Explain what kind of operation is required (selection, filtering, aggregation, joining, etc.)
- Mention which concept they should focus on (e.g., filtering rows, choosing columns, grouping results).
- If they are close, explain what logical step is missing.
- If they are wrong, suggest what SQL concept to review.

Question:
${question}

Student Attempt:
${userQuery || "No query written yet."}

Respond in 2–4 short sentences.
No SQL syntax. No examples. No code blocks.
`;

        const response = await client.responses.create({
            model: "openai/gpt-oss-20b",
            input: prompt,
        });

        res.json({ hint: response.output_text });

    } catch (error) {
        console.error("Groq Error:", error);
        res.status(500).json({ error: "Failed to generate hint" });
    }
};