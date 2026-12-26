import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  createThread,
  deleteThread,
  getThreads,
  initDatabase,
} from './src/db/database';
import { Thread } from './src/types/chat';
import ChatScreen from './src/screens/ChatScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import ThreadsModal from './src/components/ThreadsModal';

export default function App() {
  const [threads, setThreads] = useState<Thread[]>([]);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showThreads, setShowThreads] = useState(false);

  const loadThreads = () => {
    const existing = getThreads();
    if (existing.length > 0) {
      setThreads(existing);
      return existing;
    }
    const first = createThread('Percakapan Baru');
    setThreads([first]);
    return [first];
  };

  useEffect(() => {
    initDatabase();
    const initial = loadThreads();
    setActiveThreadId(initial[0].id);
  }, []);

  const handleCreateThread = () => {
    const newThread = createThread('Percakapan Baru');
    setThreads(getThreads());
    setActiveThreadId(newThread.id);
    setShowThreads(false);
  };

  const handleDeleteThread = (threadId: string) => {
    deleteThread(threadId);
    const remaining = loadThreads();
    if (activeThreadId === threadId) {
      setActiveThreadId(remaining[0].id);
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {showSettings ? (
        <SettingsScreen onBack={() => setShowSettings(false)} />
      ) : activeThreadId ? (
        <>
          <ChatScreen
            threadId={activeThreadId}
            onOpenSettings={() => setShowSettings(true)}
            onOpenThreads={() => setShowThreads(true)}
            onThreadUpdated={() => setThreads(getThreads())}
          />
          <ThreadsModal
            visible={showThreads}
            threads={threads}
            activeThreadId={activeThreadId}
            onSelectThread={(id) => setActiveThreadId(id)}
            onCreateThread={handleCreateThread}
            onDeleteThread={handleDeleteThread}
            onClose={() => setShowThreads(false)}
          />
        </>
      ) : null}
    </SafeAreaProvider>
  );
}
