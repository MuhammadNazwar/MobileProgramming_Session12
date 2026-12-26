import { createOpenAI } from '@ai-sdk/openai';
import { createAnthropic } from '@ai-sdk/anthropic';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { generateText } from 'ai';
import { AIProvider } from '../types/chat';
import { getApiKey } from './keyStorage';

function sanitizeErrorMessage(err: unknown): string {
  const rawMessage = err instanceof Error ? err.message : String(err);
  // Sensor pola API key umum (sk-..., AIza..., Bearer ...) agar tidak pernah tampil di log/UI
  return rawMessage
    .replace(/(sk-[a-zA-Z0-9_-]+)/g, '[REDACTED_KEY]')
    .replace(/(AIza[a-zA-Z0-9_-]+)/g, '[REDACTED_KEY]')
    .replace(/(Bearer\s+[a-zA-Z0-9._-]+)/gi, 'Bearer [REDACTED_KEY]');
}

function getModelInstance(provider: AIProvider, apiKey: string, modelId: string) {
  switch (provider) {
    case 'openai':
      return createOpenAI({ apiKey })(modelId);
    case 'anthropic':
      return createAnthropic({ apiKey })(modelId);
    case 'google':
      return createGoogleGenerativeAI({ apiKey })(modelId);
  }
}

export async function sendPromptToAI(
  provider: AIProvider,
  modelId: string,
  messages: { role: 'user' | 'assistant'; content: string }[]
): Promise<string> {
  const apiKey = await getApiKey(provider);
  if (!apiKey) {
    throw new Error(
      `API Key untuk ${provider.toUpperCase()} belum diatur. Silakan tambahkan di menu API Keys.`
    );
  }

  try {
    const modelInstance = getModelInstance(provider, apiKey, modelId);

    const { text } = await generateText({
      model: modelInstance,
      messages,
    });

    return text;
  } catch (error) {
    // Hanya log pesan yang sudah disanitasi, jangan pernah log objek error mentah atau apiKey
    const safeMessage = sanitizeErrorMessage(error);
    console.warn(`[AI Request Failed - ${provider}]:`, safeMessage);
    throw new Error(safeMessage);
  }
}
