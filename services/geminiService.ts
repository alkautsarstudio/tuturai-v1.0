
import { GoogleGenAI, Modality } from "@google/genai";
import { VOConfig, VoiceName } from "../types";
import { decodeBase64, decodePCMToAudioBuffer, audioBufferToWav } from "../utils/audioUtils";

export async function generateSpeech(config: VOConfig): Promise<{ blob: Blob; url: string }> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const speedDescription = config.speed < 0.9 ? "lambat dan jelas" : 
                         config.speed > 1.1 ? "cepat dan bersemangat" : "kecepatan normal";
                         
  const fullPrompt = `Ucapkan naskah ${config.purpose} ini dengan gaya ${config.style} dan intonasi ${config.intonation}. Bicara ${speedDescription}: "${config.text}"`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: fullPrompt }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: config.voiceName as VoiceName },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    
    if (!base64Audio) {
      throw new Error("Gagal menerima data audio dari API");
    }

    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    const pcmData = decodeBase64(base64Audio);
    const audioBuffer = await decodePCMToAudioBuffer(pcmData, audioCtx, 24000, 1);
    
    const wavBlob = audioBufferToWav(audioBuffer);
    const url = URL.createObjectURL(wavBlob);

    return { blob: wavBlob, url };
  } catch (error) {
    console.error("Speech Generation Error:", error);
    throw error;
  }
}

export async function previewVoice(voiceName: VoiceName): Promise<{ url: string }> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Halo, saya ${voiceName}, siap membantu Anda di Tutur AI.`;
  
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text: prompt }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) throw new Error("Preview gagal");

  const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
  const pcmData = decodeBase64(base64Audio);
  const audioBuffer = await decodePCMToAudioBuffer(pcmData, audioCtx, 24000, 1);
  const wavBlob = audioBufferToWav(audioBuffer);
  return { url: URL.createObjectURL(wavBlob) };
}
