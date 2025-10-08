
import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateQuizQuestions(): Promise<QuizQuestion[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate 15 unique multiple-choice questions about 1D and 2D arrays in C programming. Cover topics like declaration, initialization, traversal with for/while loops, memory, and pointers. Provide the questions in a JSON array format.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: { type: Type.ARRAY, items: { type: Type.STRING } },
              correctAnswer: { type: Type.STRING },
            },
          },
        },
      },
    });

    const jsonText = response.text.trim();
    const questions = JSON.parse(jsonText);
    return questions;
  } catch (error) {
    console.error("Error generating quiz questions:", error);
    // Return a default set of questions on error
    return [
        {
          question: "What is the correct way to declare a 1D integer array of size 10 in C?",
          options: ["int arr[10];", "array int[10];", "int arr;", "arr[10] of int;"],
          correctAnswer: "int arr[10];"
        },
        {
          question: "Array indices in C start from?",
          options: ["1", "0", "-1", "It depends on the array type"],
          correctAnswer: "0"
        }
    ];
  }
}


export async function evaluateChallengeCode(challengeDescription: string, userCode: string): Promise<string> {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `You are a C programming expert and a helpful teaching assistant. A student is trying to solve the following challenge: "${challengeDescription}". Here is their C code snippet: \n\n\`\`\`c\n${userCode}\n\`\`\`\n\nIs this code a correct and reasonable solution to the challenge? Provide short, constructive feedback. Start your response with "Correct:" or "Incorrect:". Then, briefly explain why and suggest improvements if needed.`,
        });
        return response.text;
    } catch (error) {
        console.error("Error evaluating code:", error);
        return "Sorry, I couldn't evaluate your code at the moment. Please try again later.";
    }
}
