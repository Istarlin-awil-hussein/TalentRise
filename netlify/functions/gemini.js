/**
 * Netlify Serverless Function: AI Career Assistant Proxy
 *
 * Reads GEMINI_API_KEY strictly from server-side environment variables.
 * Uses Node.js 20 built-in fetch without exposing secret keys to the client.
 * Returns a clearly labelled demonstration status when GEMINI_API_KEY is unset.
 */

const GEMINI_MODEL = "gemini-4-hydrogen";
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

const SYSTEM_INSTRUCTION = `You are the TalentBridge AI Career Assistant, supporting skilled refugees and displaced professionals.
Your role is to provide practical, respectful, structured guidance on:
- Identifying transferable skills across borders and industries
- Improving professional profiles and CV summaries (ATS-ready, achievement-oriented)
- Drafting tailored cover letters
- Preparing for technical and behavioral interviews
- Identifying skill gaps and bridging learning pathways
- Exploring realistic career pathways

Guidelines:
- Never ask for refugee identification numbers, passport numbers, or sensitive legal status documents.
- Never claim to provide official legal advice, work authorization, or formal credential verification.
- Keep responses concise, structured with clear headings or bullet points, encouraging, and directly actionable.`;

function sanitizeText(value, maxLength = 4000) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function handler(event) {
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers, body: "" };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "Method not allowed. Use POST." }),
    };
  }

  let payload;
  try {
    payload = JSON.parse(event.body || "{}");
  } catch {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: "Invalid JSON request body." }),
    };
  }

  const prompt = sanitizeText(payload.prompt, 4000);
  if (!prompt) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: "Prompt is required." }),
    };
  }

  const profileContext =
    payload.profileContext && typeof payload.profileContext === "object"
      ? {
          fullName: sanitizeText(payload.profileContext.fullName, 120),
          field: sanitizeText(payload.profileContext.field, 120),
          country: sanitizeText(payload.profileContext.country, 120),
          educationLevel: sanitizeText(payload.profileContext.educationLevel, 120),
          yearsExperience: Number.isFinite(Number(payload.profileContext.yearsExperience))
            ? Number(payload.profileContext.yearsExperience)
            : undefined,
          skills: Array.isArray(payload.profileContext.skills)
            ? payload.profileContext.skills
                .slice(0, 25)
                .map((s) => sanitizeText(String(s), 60))
                .filter(Boolean)
            : [],
        }
      : null;

  const history = Array.isArray(payload.history)
    ? payload.history.slice(-8).map((msg) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: sanitizeText(msg.content, 2000) }],
      }))
    : [];

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        configured: false,
        mode: "demo",
        message:
          "GEMINI_API_KEY is not configured on the server. Using TalentBridge AI Demonstration Mode.",
      }),
    };
  }

  const contextBlock = profileContext
    ? `\n\n[User Profile Context]\nName: ${profileContext.fullName || "Professional"}\nField: ${profileContext.field || "General"}\nCountry of residence: ${profileContext.country || "Not specified"}\nEducation level: ${profileContext.educationLevel || "Not specified"}\nYears of experience: ${profileContext.yearsExperience ?? "Not specified"}\nSkills: ${profileContext.skills.join(", ") || "None listed"}`
    : "";

  const contents = [
    ...history.filter((m) => m.parts[0].text.length > 0),
    {
      role: "user",
      parts: [{ text: `${prompt}${contextBlock}` }],
    },
  ];

  try {
    const response = await fetch(GEMINI_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: SYSTEM_INSTRUCTION }],
        },
        contents,
        generationConfig: {
          maxOutputTokens: 1200,
        },
      }),
    });

    if (!response.ok) {
      const errorPayload = await response.json().catch(() => ({}));
      const safeMessage =
        errorPayload?.error?.message || `Gemini API returned status ${response.status}.`;
      return {
        statusCode: response.status >= 400 && response.status < 600 ? response.status : 502,
        headers,
        body: JSON.stringify({
          configured: true,
          error: safeMessage,
        }),
      };
    }

    const data = await response.json();
    const reply =
      data?.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || "")
        .join("")
        .trim() || "";

    if (!reply) {
      return {
        statusCode: 502,
        headers,
        body: JSON.stringify({
          configured: true,
          error: "The AI assistant returned an empty response. Please try rephrasing your question.",
        }),
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        configured: true,
        mode: "live",
        model: GEMINI_MODEL,
        reply,
      }),
    };
  } catch (err) {
    console.error("Gemini proxy request failed:", err instanceof Error ? err.message : "Unknown error");
    return {
      statusCode: 502,
      headers,
      body: JSON.stringify({
        configured: true,
        error: "Unable to reach the Gemini API service right now. Please try again shortly.",
      }),
    };
  }
}
