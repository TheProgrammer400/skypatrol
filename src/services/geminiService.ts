
import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const SEGMENTATION_PROMPT = `Abstract architectural photography, top-down drone view of a construction site. A segmented image where the detailed texture of the concrete roofs is preserved against a solid black negative space that masks the ground and surrounding area.`;

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result.split(',')[1]);
    };
    reader.onerror = (error) => reject(error);
  });
};

export const segmentRooftopImage = async (file: File): Promise<string> => {
  try {
    const base64Data = await fileToBase64(file);
    const mimeType = file.type;

    if (!mimeType.startsWith('image/')) {
        throw new Error('Invalid file type. Please upload an image.');
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { data: base64Data, mimeType } },
          { text: SEGMENTATION_PROMPT }
        ]
      },
      config: {
        responseModalities: [Modality.IMAGE],
      }
    });

    const imagePart = response.candidates?.[0]?.content?.parts.find(part => part.inlineData);

    if (imagePart && imagePart.inlineData) {
        const generatedBase64 = imagePart.inlineData.data;
        const generatedMimeType = imagePart.inlineData.mimeType;
        return `data:${generatedMimeType};base64,${generatedBase64}`;
    } else {
        const textResponse = response.text?.trim();
        if (textResponse) {
             throw new Error(`API returned a text response: ${textResponse}`);
        }
        throw new Error("API did not return a valid image. The model might not have been able to process this specific image.");
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to analyze image: ${error.message}`);
    }
    throw new Error("An unknown error occurred during image analysis.");
  }
};