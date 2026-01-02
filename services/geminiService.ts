
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const refineVisionPrompt = async (goal: string, style: string): Promise<{ prompt: string; title: string; description: string }> => {
  const ai = getAI();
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

  return JSON.parse(response.text);
};

export const generateVisionImage = async (prompt: string, referenceImage?: string): Promise<string> => {
  const ai = getAI();
  
  const contents: any = {
    parts: []
  };

  if (referenceImage) {
    // Strip header if present
    const base64Data = referenceImage.split(',')[1] || referenceImage;
    contents.parts.push({
      inlineData: {
        data: base64Data,
        mimeType: 'image/png'
      }
    });
    contents.parts.push({
      text: `Using the provided person as the protagonist, generate a high-resolution 2026 vision image: ${prompt}. Ensure physical features and likeness are maintained. Vibrant, high quality, photorealistic.`
    });
  } else {
    contents.parts.push({
      text: `Create a cinematic vision board image for the year 2026: ${prompt}. Style: high-resolution, vibrant, clean.`
    });
  }

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: contents,
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }

  throw new Error("No image data returned from Gemini");
};
