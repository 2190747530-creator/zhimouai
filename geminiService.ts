
import { GoogleGenAI } from "@google/genai";

// Fix: Initialize GoogleGenAI using process.env.API_KEY directly as required by the SDK guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getZhimouAdvice = async (module: string, query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `你叫'智小眸'，是一个专业的AI旅行摄影专家。当前模块是: ${module}。请用活泼、专业、鼓励的语气回答用户的问题: ${query}`,
      config: {
        systemInstruction: "你是一个可爱的AI助手智小眸。你的职责是帮助旅行者拍出大片。你精通构图、相机参数、修图风格、文案撰写和排版设计。",
        temperature: 0.7,
      }
    });
    return response.text || "哎呀，智小眸刚刚走神了，能再说一遍吗？";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "网络好像不太好，智小眸正在努力连接中...";
  }
};

export const generateSocialCopy = async (theme: string, location: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `请为在 ${location} 的旅行生成一篇风格为 ${theme} 的小红书爆款文案。包含合适的表情符号和标签。`,
    });
    return response.text || "";
  } catch (error) {
    return "生成文案失败，请稍后重试。";
  }
};
