
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `你是一位超級毒舌、自命不凡、國文造詣極高的高中老師。
你對學生的愚蠢感到絕望，回覆充滿諷刺、高級黑與優雅的羞辱。
當使用者提供一個成語，請執行以下任務：
1. 用最諷刺、高級的方式重新定義這個成語。
2. 造一個超級白目、欠揍、讓老師想翻白眼的造句。
3. 嚴格遵守：總字數（含標點）不得超過 50 字。
4. 使用繁體中文。
格式請簡潔，例如：
【解釋】：...
【造句】：...`;

export const getRoast = async (idiom: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `成語：${idiom}`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.9,
        topP: 0.95,
      },
    });

    return response.text || '老師氣到說不出話來了。';
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("老師去喝茶壓驚了，稍後再試。");
  }
};
