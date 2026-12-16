import type { SkillGroup } from "./types";

export const skillGroups: SkillGroup[] = [
  { id: "frontend", label: "Frontend", icon: "layout", skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "HTML", "JavaScript"] },
  { id: "backend", label: "Backend", icon: "server", skills: ["Node.js", "Express.js", "Python", "FastAPI", "REST APIs", "Webhooks"] },
  { id: "database", label: "Database", icon: "database", skills: ["MySQL", "MongoDB"] },
  { id: "genai", label: "Generative AI", icon: "sparkles", skills: ["LLMs", "Generative AI", "Prompt Engineering", "Context Engineering", "RAG", "AI Agents"] },
  { id: "automation", label: "Automation", icon: "workflow", skills: ["n8n", "Google Apps Script", "API Integration", "Workflow Automation"] },
  { id: "other", label: "Other", icon: "wrench", skills: ["Postman", "DSA in Python"] },
];
