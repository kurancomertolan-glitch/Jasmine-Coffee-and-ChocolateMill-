import { GoogleGenAI } from "@google/genai";
import { ImageEditConfig, VideoGenConfig } from "../types";

// Helper to get fresh API client
const getClient = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const editImageWithGemini = async (config: ImageEditConfig): Promise<string> => {
  const ai = getClient();
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: config.base64Image,
              mimeType: config.mimeType,
            },
          },
          {
            text: config.prompt,
          },
        ],
      },
    });

    // Extract image from response
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
        }
      }
    }
    
    throw new Error("No image generated in response.");
  } catch (error) {
    console.error("Error editing image:", error);
    throw error;
  }
};

export const generateVideoWithVeo = async (config: VideoGenConfig): Promise<string> => {
  const ai = getClient();
  
  try {
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: config.prompt || "Animate this image naturally", 
      image: {
        imageBytes: config.base64Image,
        mimeType: 'image/png', // Assuming PNG for consistency, usually safer to check source
      },
      config: {
        numberOfVideos: 1,
        resolution: '720p', // Fast model supports 720p
        aspectRatio: config.aspectRatio,
      }
    });

    // Poll for completion
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 5000)); // Poll every 5s
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!videoUri) throw new Error("No video URI returned.");

    // Fetch the actual video bytes using the API key
    const videoResponse = await fetch(`${videoUri}&key=${process.env.API_KEY}`);
    if (!videoResponse.ok) throw new Error("Failed to download generated video.");
    
    const blob = await videoResponse.blob();
    return URL.createObjectURL(blob);

  } catch (error) {
    console.error("Error generating video:", error);
    throw error;
  }
};