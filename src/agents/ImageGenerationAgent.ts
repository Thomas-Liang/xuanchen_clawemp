import { BaseAgent, AgentResponse } from './BaseAgent';
import { GoogleGenAI } from "@google/genai";

export class ImageGenerationAgent extends BaseAgent {
  name = "图像生成 (Image Generation)";
  description = "根据文字描述生成高质量图片，支持多种比例。";
  icon = "Camera";

  async execute(input: string): Promise<AgentResponse> {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              text: input,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1"
          }
        }
      });

      let imageUrl = '';
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64EncodeString = part.inlineData.data;
          imageUrl = `data:image/png;base64,${base64EncodeString}`;
          break;
        }
      }

      if (!imageUrl) {
        return {
          success: false,
          message: "未能生成图片，请尝试更换描述词。",
          error: "No image data returned"
        };
      }

      return {
        success: true,
        message: `图片生成成功: ${input}`,
        data: { imageUrl, type: 'image' }
      };
    } catch (error) {
      return {
        success: false,
        message: "图片生成失败",
        error: error instanceof Error ? error.message : String(error)
      };
    }
  }
}
