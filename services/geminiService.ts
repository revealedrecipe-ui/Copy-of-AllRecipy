

import { GoogleGenAI, GenerateContentResponse, Modality, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  console.warn("API_KEY environment variable not set. AI features may not work.");
}
const ai = new GoogleGenAI({ apiKey: API_KEY! });

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
};

export const streamChat = async (prompt: string, useThinking: boolean, useGrounding: boolean, image?: File) => {
    let modelName = 'gemini-flash-lite-latest';
    const config: {
        tools?: any[];
        thinkingConfig?: object;
    } = {};
    const parts: any[] = [];

    if (image) {
        modelName = 'gemini-2.5-flash';
        const imagePart = await fileToGenerativePart(image);
        parts.push(imagePart);
    }
    
    parts.push({ text: prompt });
    
    if (useThinking) {
        modelName = 'gemini-2.5-pro';
        config.thinkingConfig = { thinkingBudget: 24576 };
    }

    if (useGrounding) {
        modelName = 'gemini-2.5-flash';
        config.tools = [{ googleSearch: {} }];
    }

    if (useThinking && !useGrounding) {
        const response = await ai.models.generateContent({
            model: modelName,
            contents: { parts },
            config,
        });
        return { response, stream: null };
    }

    const stream = await ai.models.generateContentStream({
        model: modelName,
        contents: { parts },
        config,
    });
    return { stream, response: null };
};

export const generateSpeech = async (text: string): Promise<string | undefined> => {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: `Say this for a recipe instruction: ${text}` }] }],
        config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
                voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: 'Kore' },
                },
            },
        },
    });
    return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
};

export const extractRecipeFromUrl = async (url: string): Promise<any | null> => {
    const prompt = `From the article at the URL "${url}", extract the recipe details. Respond with ONLY a valid JSON object that follows this structure: { "title": "string", "summary": "string", "ingredients": ["string"], "instructions": "string", "imageUrl": "string", "readyInMinutes": number, "calories": number }. The imageUrl should be the main recipe image from the article. If readyInMinutes or calories are not found, return null for those fields. Do not add any markdown formatting like \`\`\`json or any other text.`;
    
    let responseText = '';
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                tools: [{ googleSearch: {} }]
            }
        });

        responseText = response.text.trim();
        // Clean potential markdown code blocks
        const cleanedJsonText = responseText.replace(/^```json\s*|```\s*$/g, '');
        return JSON.parse(cleanedJsonText);
    } catch (error) {
        console.error("Error extracting recipe from URL:", error);
        // If parsing fails, log the raw response we received.
        if (error instanceof SyntaxError && responseText) {
            console.error("Raw Gemini response that failed to parse:", responseText);
        }
        return null;
    }
};

export const generateImageForRecipe = async (recipeTitle: string): Promise<string | null> => {
    try {
        const prompt = `A high-quality, vibrant, and appetizing photo of a dish called "${recipeTitle}". Top-down view, on a clean background.`;
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [{ text: prompt }],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });
        
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64ImageBytes: string = part.inlineData.data;
                // Return a data URL
                return `data:image/png;base64,${base64ImageBytes}`;
            }
        }
        return null;
    } catch (error) {
        console.error("Error generating image for recipe:", error);
        return null;
    }
};

export const categorizeRecipe = async (title: string, summary: string): Promise<string> => {
    const categories = ['Quick & Easy', 'Vegan Delights', 'Healthy Choices'];
    const prompt = `Based on the following recipe title and summary, classify it into ONE of these categories: "${categories.join('", "')}". If it doesn't fit any of these, classify it as "General". Respond with ONLY the category name. Do not add any explanation or other text.

    Title: "${title}"
    Summary: "${summary}"

    Category:`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        const category = response.text.trim().replace(/"/g, '');
        // A simple validation to ensure it's one of the expected categories.
        if ([...categories, 'General'].includes(category)) {
            return category;
        }
        console.warn(`Unexpected category from AI: "${category}". Defaulting to "General".`);
        return 'General'; // Fallback for unexpected responses
    } catch (error) {
        console.error("Error categorizing recipe:", error);
        return 'General'; // Fallback on error
    }
};