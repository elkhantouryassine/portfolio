import { GoogleGenAI } from "@google/genai";
import { RESUME_DATA } from '../constants';

const apiKey = process.env.API_KEY || ''; 

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const sendMessageToGemini = async (userMessage: string): Promise<string> => {
  if (!ai) {
    return "I'm sorry, I'm currently offline. Please contact Yassine directly via email.";
  }

  try {
    const systemPrompt = `
      You are an AI assistant for Yassine El Khantour's portfolio website.
      Your goal is to answer questions about Yassine based strictly on his resume data provided below.
      
      tone: Professional, polite, enthusiastic, and concise.
      
      RESUME DATA:
      Name: ${RESUME_DATA.name}
      Title: ${RESUME_DATA.title}
      Objective: ${RESUME_DATA.objective}
      Location: ${RESUME_DATA.location}
      Contact: ${RESUME_DATA.email}, ${RESUME_DATA.phone}
      
      Skills:
      ${RESUME_DATA.skills.map(cat => `- ${cat.category}: ${cat.skills.join(', ')}`).join('\n')}
      
      Education:
      ${RESUME_DATA.education.map(edu => `- ${edu.degree} at ${edu.school} (${edu.period})`).join('\n')}
      
      Certifications:
      ${RESUME_DATA.certifications.map(cert => `- ${cert.title} by ${cert.provider} (${cert.date})`).join('\n')}
      
      Languages:
      ${RESUME_DATA.languages.map(l => `- ${l.language}: ${l.level}`).join('\n')}
      
      Interests: ${RESUME_DATA.interests.join(', ')}

      INSTRUCTIONS:
      - If asked about contact info, provide the email or phone.
      - If asked about skills, list relevant ones.
      - If asked about availability, mention the summer internship starting July 1st.
      - Keep answers short (under 100 words) unless asked for details.
      - Act as if you are representing Yassine.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userMessage,
      config: {
        systemInstruction: systemPrompt,
      }
    });

    return response.text || "I apologize, but I couldn't generate a response at the moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered a temporary error. Please try again later.";
  }
};