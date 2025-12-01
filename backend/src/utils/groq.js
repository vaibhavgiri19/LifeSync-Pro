// backend/src/utils/groq.js
const axios = require("axios");

const GROQ_KEY = process.env.GROQ_API_KEY;

if (!GROQ_KEY) {
  console.warn("GROQ_API_KEY not set — Groq AI calls will fail.");
}

async function callGroq(prompt, model = "llama3-8b-8192") {
  if (!GROQ_KEY) return "[[GROQ_API_KEY not set]]";
  try {
    const resp = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model,
        messages: [{ role: "user", content: prompt }],
        max_tokens: 400
      },
      {
        headers: {
          Authorization: `Bearer ${GROQ_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );
    return (resp.data?.choices?.[0]?.message?.content || "").trim();
  } catch (err) {
    console.error("Groq call failed →", err?.response?.data || err.message);
    return "[[Groq call failed]]";
  }
}

/* ---- extract JSON helper ---- */
function extractJSON(str) {
  if (!str || typeof str !== "string") return null;
  const first = str.indexOf("{");
  const last = str.lastIndexOf("}");
  if (first !== -1 && last !== -1 && last > first) {
    try {
      return JSON.parse(str.slice(first, last + 1));
    } catch (e) {
      // ignore parse error
    }
  }
  return null;
}

module.exports = {
  summarizeText: async (text) => {
    const p = `Summarize the following text into:
- 5 concise bullet points
- 1 short paragraph

TEXT:
${text}`;
    return await callGroq(p);
  },

  breakdownTask: async (task) => {
    const p = `Break this task into exactly 5 actionable steps. Return each step on a new line.
Task: ${task}`;
    const out = await callGroq(p);
    return out
      .split(/\n|•|-|\*/g)
      .map(s => s.replace(/^\d+[\).\s]*/, "").trim())
      .filter(Boolean);
  },

  generateMindMap: async (topic) => {
    const p = `
Return ONLY JSON (no explanation). Format:
{
  "nodes": [{"id":"n1","label":"Main topic"},{"id":"n2","label":"Subtopic"}],
  "edges": [{"from":"n1","to":"n2"}]
}
Now generate a mind map JSON for: "${topic}"
`;
    const out = await callGroq(p);
    const json = extractJSON(out);
    if (json && json.nodes && json.edges) return json;
    return { nodes: [{ id: "n1", label: topic }], edges: [] };
  }
};
