
import { GoogleGenAI, Type } from "@google/genai";
import { StudentProfile, AIResponse } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const generateCareerSuggestions = async (profile: StudentProfile): Promise<AIResponse> => {
  const prompt = `
    Phân tích hồ sơ học sinh vùng cao sau đây để đề xuất 3 lộ trình nghề nghiệp phù hợp.
    Học sinh: ${profile.fullName}
    Dân tộc: ${profile.ethnicGroup}
    Địa điểm: ${profile.location}
    Sở thích: ${profile.interests.join(", ")}
    Năng lực: ${profile.strengths.join(", ")}
    Điều kiện địa phương: ${profile.localConditions}

    Yêu cầu:
    1. Nghề nghiệp phải tận dụng được bản sắc văn hóa và nguồn lực tại địa phương (ví dụ: du lịch cộng đồng, nông nghiệp công nghệ cao, dược liệu, bảo tồn văn hóa, hoặc kinh tế số từ xa).
    2. Lộ trình phải thực tế, khoa học và có tính sư phạm.
    3. Đề cao đạo đức nghề nghiệp và sự phát triển bền vững của vùng cao.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          suggestions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                relevanceToLocalCulture: { type: Type.STRING },
                requiredSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
                localSustenancePotential: { type: Type.STRING },
                roadmapSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["title", "description", "relevanceToLocalCulture", "requiredSkills", "localSustenancePotential", "roadmapSteps"]
            }
          },
          analysisNote: { type: Type.STRING }
        },
        required: ["suggestions", "analysisNote"]
      }
    }
  });

  return JSON.parse(response.text || "{}") as AIResponse;
};
