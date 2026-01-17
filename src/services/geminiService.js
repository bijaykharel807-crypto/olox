import { GoogleGenAI } from "@google/genai";

export async function generateGeminiResponse(
  prompt, 
  context, 
  systemInstruction = "Ești un asistent util și concis." 
) {
  if (!process.env.API_KEY) {
    throw new Error("Variabila de mediu API_KEY nu este setată.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    let fullPrompt;
    if (context && context !== "Acesta este un instrument de traducere generală.") { 
        fullPrompt = `Ești un asistent util care oferă informații despre anunțuri.
        Pe baza detaliilor anunțului și a întrebării utilizatorului, oferă un răspuns concis și util.
        
        Detalii anunț:
        \`\`\`
        ${context}
        \`\`\`
        
        Întrebarea utilizatorului: "${prompt}"
        `;
    } else { 
        fullPrompt = prompt;
    }


    const response = await ai.models.generateContent({ 
      model: "gemini-3-flash-preview",
      contents: fullPrompt,
      config: {
        systemInstruction: systemInstruction, 
        temperature: 0.7,
        maxOutputTokens: 250,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("API-ul Gemini a returnat un răspuns gol.");
    }
    return text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error && error.message.includes("Requested entity was not found.")) {
        
        if (window.aistudio && window.aistudio.openSelectKey) {
            await window.aistudio.openSelectKey();
     
        }
        throw new Error("Cheia API este invalidă sau neselectată. Vă rugăm să selectați o cheie API validă.");
    }
    throw new Error(`Eroare la obținerea răspunsului de la AI: ${error instanceof Error ? error.message : String(error)}`);
  }
}