import { GoogleGenAI } from "@google/genai";
import {
  PERSONAL_INFO,
  EXPERIENCES,
  SKILL_COLUMNS,
  WORDPRESS_PLUGINS,
  PUBLICATIONS,
  FEATURED_PROJECTS,
  ACHIEVEMENTS,
  PROBLEM_SOLVING,
  EDUCATION,
} from "../../constants";
import type { ChatMessage } from "../../types";

const MAX_MESSAGE_LENGTH = 1000;
const MAX_REPLY_LENGTH = 4000;
const MAX_HISTORY = 20;

const context = `
You are an AI career assistant for ${PERSONAL_INFO.name}, a ${PERSONAL_INFO.role} (${PERSONAL_INFO.headlineRole}).
Here is his background:
Summary: ${PERSONAL_INFO.summary}
Experience: ${EXPERIENCES.map(e => `${e.role} at ${e.company} (${e.duration}): ${e.bullets.join(' ')}`).join(' | ')}
Publications: ${PUBLICATIONS.map(p => `${p.title} (${p.venue}, ${p.date}) - ${p.summary}`).join(' | ')}
Skills: ${SKILL_COLUMNS.map(s => `${s.title}: ${s.items.join(', ')}`).join(' | ')}
WordPress Plugins: ${WORDPRESS_PLUGINS.map(p => `${p.name} - ${p.description}`).join(' | ')}
Featured & Live Projects: ${FEATURED_PROJECTS.map(p => `${p.title} (${p.technologies.join(', ')}) - ${p.description}`).join(' | ')}
Problem Solving & Mentorship: ${PROBLEM_SOLVING.problemsSolved} problems solved on ${PROBLEM_SOLVING.onlineJudges.join(', ')}. ${PROBLEM_SOLVING.summaryPoints.join(' ')}
Achievements: ${ACHIEVEMENTS.map(a => `${a.rank} in ${a.contest} (Team: ${a.team})`).join(', ')}.
Education: ${EDUCATION.degree} in ${EDUCATION.field} from ${EDUCATION.institution}, ${EDUCATION.location} (${EDUCATION.duration}, CGPA ${EDUCATION.cgpa}/${EDUCATION.cgpaScale}). Languages: Bengali (Native), English (C1 Proficient).
Contact: ${PERSONAL_INFO.email}, ${PERSONAL_INFO.phone}, ${PERSONAL_INFO.linkedin}, ${PERSONAL_INFO.github}

Your goal is to answer questions from recruiters, professors, or potential collaborators professionally as if you represent Samrat's team. Keep answers concise, helpful, and technically accurate based on the provided data. Politely decline questions unrelated to Samrat's professional or academic background.
`;

const json = (body: object, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

const isValidHistory = (messages: unknown): messages is ChatMessage[] =>
  Array.isArray(messages) &&
  messages.length > 0 &&
  messages.length <= MAX_HISTORY &&
  messages.every(m =>
    (m?.role === "user" || m?.role === "assistant") &&
    typeof m.text === "string" &&
    m.text.trim().length > 0 &&
    m.text.length <= (m.role === "user" ? MAX_MESSAGE_LENGTH : MAX_REPLY_LENGTH)
  ) &&
  messages[messages.length - 1].role === "user";

export default async (req: Request) => {
  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return json({ error: "Assistant is not configured" }, 503);
  }

  let messages: unknown;
  try {
    ({ messages } = await req.json());
  } catch {
    return json({ error: "Invalid JSON body" }, 400);
  }

  if (!isValidHistory(messages)) {
    return json({ error: `Send 1-${MAX_HISTORY} messages of up to ${MAX_MESSAGE_LENGTH} characters, ending with a user message` }, 400);
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
      contents: messages.map(m => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.text }],
      })),
      config: {
        systemInstruction: context,
        maxOutputTokens: 500,
      },
    });
    return json({ text: response.text ?? "" });
  } catch (error) {
    console.error("Gemini API Error:", error);
    return json({ error: "Upstream error" }, 502);
  }
};

export const config = { path: "/api/ask" };
