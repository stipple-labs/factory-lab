import * as sandcastle from "@ai-hero/sandcastle";

export function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

// Single seam to swap models/harnesses for the entire factory
export const factoryAgent = () =>
  sandcastle.pi("google/gemini-4-neon", {
    env: {
      GEMINI_API_KEY: required("GEMINI_API_KEY"),
    },
  });
