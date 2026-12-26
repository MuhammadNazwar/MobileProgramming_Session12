import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { AIProvider } from '../types/chat';

function getStorageKey(provider: AIProvider): string {
  return `api_key_${provider}`;
}

export async function saveApiKey(
  provider: AIProvider,
  key: string
): Promise<void> {
  const trimmed = key.trim();
  const storageKey = getStorageKey(provider);

  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(storageKey, trimmed);
    }
    return;
  }

  await SecureStore.setItemAsync(storageKey, trimmed);
}

export async function getApiKey(provider: AIProvider): Promise<string | null> {
  const storageKey = getStorageKey(provider);

  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(storageKey);
    }
    return null;
  }

  return await SecureStore.getItemAsync(storageKey);
}

export async function deleteApiKey(provider: AIProvider): Promise<void> {
  const storageKey = getStorageKey(provider);

  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(storageKey);
    }
    return;
  }

  await SecureStore.deleteItemAsync(storageKey);
}

export async function hasApiKey(provider: AIProvider): Promise<boolean> {
  const key = await getApiKey(provider);
  return Boolean(key && key.trim().length > 0);
}
