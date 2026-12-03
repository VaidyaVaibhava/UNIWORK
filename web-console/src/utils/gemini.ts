import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY as string;

let _client: GoogleGenerativeAI | null = null;
function client() {
  if (!_client) _client = new GoogleGenerativeAI(API_KEY);
  return _client;
}

function model(name = "gemini-1.5-flash") {
  return client().getGenerativeModel({ model: name });
}

// ─── Feature 1: Smart Chatbot ─────────────────────────────────────────────────
export interface ChatMessage { role: "user" | "model"; text: string; }

export async function chatWithAssistant(
  history: ChatMessage[],
  userMessage: string,
  appContext: string
): Promise<string> {
  const m = model();

  const systemPrompt = `You are UniWork Assistant, an AI helper built into a university workforce management app.
You help university support staff (cleaners, mess waiters, store staff) and their supervisors.
Respond in the SAME language the user writes in (Hindi, Punjabi, or English).
Keep answers short, clear, and practical — these are busy workers on mobile phones.
You have access to the following live app data:
${appContext}

Rules:
- Never make up data not in the context.
- For attendance/leave questions, give exact numbers from context.
- If asked about tasks, list them clearly.
- If the question is unrelated to work management, politely redirect.
- Use simple words. Avoid jargon.`;

  const contents = [
    ...history.map(h => ({
      role: h.role,
      parts: [{ text: h.text }],
    })),
    { role: "user" as const, parts: [{ text: userMessage }] },
  ];

  const result = await m.generateContent({
    systemInstruction: systemPrompt,
    contents,
  });

  return result.response.text();
}

// ─── Feature 2: Shift Summary ─────────────────────────────────────────────────
export async function generateShiftSummary(summaryContext: string): Promise<string> {
  const m = model();
  const prompt = `You are a shift summary writer for a university workforce management system.
Write a concise, friendly shift-end summary for the supervisor based on this data.
Use plain English. Keep it under 150 words. Use bullet points for key stats.
Highlight any missed locations, issues raised, or outstanding tasks.

Data:
${summaryContext}`;

  const result = await m.generateContent(prompt);
  return result.response.text();
}

// ─── Feature 3: Issue Classification ─────────────────────────────────────────
export interface IssueClassification {
  category: "plumbing" | "electrical" | "damage" | "pest" | "safety" | "supply_shortage";
  severity: "low" | "medium" | "high" | "critical";
  suggestedAction: string;
  routeTo: string;
}

export async function classifyIssue(description: string): Promise<IssueClassification> {
  const m = model();
  const prompt = `Classify this maintenance/supply issue reported by a university staff member.
Reply ONLY with valid JSON matching exactly this shape:
{
  "category": one of [plumbing, electrical, damage, pest, safety, supply_shortage],
  "severity": one of [low, medium, high, critical],
  "suggestedAction": "short action string under 60 chars",
  "routeTo": "who should handle this, e.g. Plumber, Electrician, Estate Office, Store Manager"
}

Issue description: "${description}"`;

  const result = await m.generateContent(prompt);
  const raw = result.response.text().replace(/```json|```/g, "").trim();
  try {
    return JSON.parse(raw) as IssueClassification;
  } catch {
    return {
      category: "damage",
      severity: "medium",
      suggestedAction: "Review and assign to maintenance team",
      routeTo: "Estate Office",
    };
  }
}

// ─── Feature 4: Report Narration ──────────────────────────────────────────────
export async function narrateReport(reportType: string, reportData: string): Promise<string> {
  const m = model();
  const prompt = `You are a data analyst for a university workforce management system.
Write a clear, plain-English narration of the following ${reportType} report for the admin.
Highlight key insights, any red flags, and one actionable recommendation.
Keep it under 200 words. Use simple language — the reader is an estate manager, not a data scientist.

Report data:
${reportData}`;

  const result = await m.generateContent(prompt);
  return result.response.text();
}
