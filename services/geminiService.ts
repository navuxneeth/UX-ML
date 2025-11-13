import { GoogleGenAI, Type } from "@google/genai";
import type { Persona, UserFlowStep, CopywritingResult, AccessibilityResult } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generatePersona(description: string): Promise<Persona> {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Generate a detailed user persona for a UX project. The user is described as: "${description}". The persona should be realistic and detailed. Include a plausible stock photo-style image URL from picsum.photos.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          age: { type: Type.INTEGER },
          occupation: { type: Type.STRING },
          bio: { type: Type.STRING },
          goals: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          frustrations: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          imageUrl: { type: Type.STRING, description: 'A URL from picsum.photos, e.g., https://picsum.photos/200' },
        },
        required: ['name', 'age', 'occupation', 'bio', 'goals', 'frustrations', 'imageUrl'],
      },
    },
  });

  try {
    // Fix: Trim whitespace from the response text before parsing to prevent potential JSON errors.
    const json = JSON.parse(response.text.trim());
    return json as Persona;
  } catch (e) {
    console.error("Failed to parse Persona JSON:", response.text);
    throw new Error("Received an invalid format from the AI.");
  }
}


export async function generateUserFlow(task: string): Promise<UserFlowStep[]> {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Create a step-by-step user flow for the following task: "${task}". Each step should have a clear title and a concise description of the user's action or the system's response.`,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        step: { type: Type.INTEGER },
                        title: { type: Type.STRING },
                        description: { type: Type.STRING },
                    },
                    required: ["step", "title", "description"],
                }
            }
        }
    });

    try {
        // Fix: Trim whitespace from the response text before parsing to prevent potential JSON errors.
        const json = JSON.parse(response.text.trim());
        return json as UserFlowStep[];
    } catch (e) {
        console.error("Failed to parse User Flow JSON:", response.text);
        throw new Error("Received an invalid format from the AI.");
    }
}

export async function generateUICopy(context: string, tone: string): Promise<CopywritingResult> {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Generate 5-7 UI microcopy suggestions for the following context: "${context}". The desired tone is ${tone}.`,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    suggestions: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING }
                    }
                },
                required: ["suggestions"],
            }
        }
    });

    try {
        // Fix: Trim whitespace from the response text before parsing to prevent potential JSON errors.
        const json = JSON.parse(response.text.trim());
        return json as CopywritingResult;
    } catch (e) {
        console.error("Failed to parse UI Copy JSON:", response.text);
        throw new Error("Received an invalid format from the AI.");
    }
}

export async function checkAccessibility(htmlSnippet: string): Promise<AccessibilityResult> {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-pro",
        contents: `Analyze the following HTML snippet for accessibility issues based on WCAG 2.1 AA standards. For each issue found, provide a title, a brief explanation, the specific WCAG success criterion it violates, and a corrected code snippet. If no issues are found, return an empty array for "issues". Snippet: \`\`\`html\n${htmlSnippet}\n\`\`\``,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    issues: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                issueTitle: { type: Type.STRING },
                                explanation: { type: Type.STRING },
                                violates: { type: Type.STRING, description: "e.g., '1.1.1 Non-text Content'" },
                                suggestedCode: { type: Type.STRING },
                            },
                            required: ["issueTitle", "explanation", "violates", "suggestedCode"],
                        }
                    }
                },
                required: ["issues"],
            }
        }
    });
    
    try {
        // Fix: Trim whitespace from the response text before parsing to prevent potential JSON errors.
        const json = JSON.parse(response.text.trim());
        return json as AccessibilityResult;
    } catch (e) {
        console.error("Failed to parse Accessibility Check JSON:", response.text);
        throw new Error("Received an invalid format from the AI.");
    }
}
