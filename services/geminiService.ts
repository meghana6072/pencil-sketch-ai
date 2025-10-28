
import { GoogleGenAI, Modality, GenerateContentResponse } from "@google/genai";
import { SketchStyle } from "../types";

const fileToGenerativePart = (base64Data: string, mimeType: string) => {
  return {
    inlineData: {
      data: base64Data.split(',')[1],
      mimeType,
    },
  };
};

export const generateSketch = async (
  base64Image: string,
  mimeType: string,
  style: SketchStyle
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const model = 'gemini-2.5-flash-image';
  const imagePart = fileToGenerativePart(base64Image, mimeType);
  const textPart = {
    text: `Transform the provided image into a high-quality, artistic ${style}. Focus on capturing the details, shading, and texture appropriate for this style. The output must be only the image itself, with no background or text.`,
  };

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [imagePart, textPart],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64ImageBytes: string = part.inlineData.data;
        return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
      }
    }
    throw new Error("No image data found in the response.");
  } catch (error) {
    console.error("Error generating sketch:", error);
    throw new Error("Failed to generate sketch. The model may have refused to process the image. Please try another image or check the console for details.");
  }
};
