import { AIProvider } from '../types/chat';

export interface ModelOption {
  id: string;
  label: string;
  provider: AIProvider;
}

export const AVAILABLE_MODELS: ModelOption[] = [
  {
    id: 'gemini-3.5-flash-lite',
    label: 'Gemini 3.5 Flash-Lite',
    provider: 'google',
  },
  { id: 'gpt-4o', label: 'GPT-4o', provider: 'openai' },
  {
    id: 'claude-3-5-sonnet-latest',
    label: 'Claude 3.5 Sonnet',
    provider: 'anthropic',
  },
];

export interface ProviderInfo {
  id: AIProvider;
  name: string;
  placeholder: string;
  description: string;
  tierNote: string;
}

export const PROVIDERS: ProviderInfo[] = [
  {
    id: 'google',
    name: 'Google (Gemini)',
    placeholder: 'AIza...',
    description: 'Digunakan untuk model Gemini 3.5 Flash-Lite.',
    tierNote: 'Free Tier tersedia di Google AI Studio',
  },
  {
    id: 'openai',
    name: 'OpenAI (ChatGPT)',
    placeholder: 'sk-...',
    description: 'Digunakan untuk model GPT-4o dan keluarga GPT lainnya.',
    tierNote: 'Opsional — memerlukan saldo API prabayar',
  },
  {
    id: 'anthropic',
    name: 'Anthropic (Claude)',
    placeholder: 'sk-ant-...',
    description: 'Digunakan untuk model Claude 3.5 Sonnet.',
    tierNote: 'Opsional — memerlukan saldo API prabayar',
  },
];
