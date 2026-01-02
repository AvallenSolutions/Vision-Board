
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const refineVisionPrompt = async (goal: string, style: string): Promise<{ prompt: string; title: string; description: string }> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Transform this 2026 goal into a high-quality visual scene description.
      Goal: "${goal}"
      Style Theme: "${style}"
      
      The response must be in JSON format with:
      - title: A short, inspiring title (3-5 words).
      - description: A short affirmation related to the goal.
      - prompt: A highly detailed visual prompt for an image generator. Focus on lighting, environment, and placing a person (matching the provided reference) as the central figure.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            prompt: { type: Type.STRING },
          },
          required: ["title", "description", "prompt"],
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from AI");
    return JSON.parse(text);
  } catch (error) {
    console.error("Error refining prompt:", error);
    throw error;
  }
};

export const generateVisionImage = async (prompt: string, referenceImage?: string): Promise<string> => {
  const ai = getAI();
  
  const contents: any = {
    parts: []
  };

  if (referenceImage) {
    // Detect mime type from data URL
    const mimeMatch = referenceImage.match(/^data:(image\/[a-z]+);base64,/);
    const mimeType = mimeMatch ? mimeMatch[1] : 'image/png';
    const base64Data = referenceImage.split(',')[1] || referenceImage;
    
    contents.parts.push({
      inlineData: {
        data: base64Data,
        mimeType: mimeType
      }
    });
    contents.parts.push({
      text: `Task: Create a 2026 vision image based on this prompt: "${prompt}". 
      Use the provided image as a visual reference for the person in the scene. 
      Ensure high resolution, cinematic lighting, and photorealism.`
    });
  } else {
    contents.parts.push({
      text: `Task: Create a 2026 vision board image. Prompt: "${prompt}". Style: High-resolution, cinematic, vibrant.`
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: contents,
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    if (!response.candidates?.[0]?.content?.parts) {
      throw new Error("No candidates returned from image generation");
    }

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }

  throw new Error("No image data found in AI response");
};
