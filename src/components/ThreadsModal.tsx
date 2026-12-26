import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Thread } from '../types/chat';

interface ThreadsModalProps {
  visible: boolean;
  threads: Thread[];
  activeThreadId: string;
  onSelectThread: (threadId: string) => void;
  onCreateThread: () => void;
  onDeleteThread: (threadId: string) => void;
  onClose: () => void;
}

export default function ThreadsModal({
  visible,
  threads,
  activeThreadId,
  onSelectThread,
  onCreateThread,
  onDeleteThread,
  onClose,
}: ThreadsModalProps) {
  const confirmDelete = (thread: Thread) => {
    Alert.alert(
      'Hapus Sesi',
      `Hapus percakapan "${thread.title}" beserta seluruh pesannya?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: () => onDeleteThread(thread.id),
        },
      ]
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <Text style={styles.title}>Riwayat Percakapan</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Text style={styles.closeBtnText}>Tutup</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.newBtnWrapper}>
          <TouchableOpacity onPress={onCreateThread} style={styles.newBtn}>
            <Text style={styles.newBtnText}>+ Percakapan Baru</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={threads}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => {
            const isActive = item.id === activeThreadId;
            return (
              <View
                style={[styles.threadRow, isActive && styles.threadRowActive]}
              >
                <TouchableOpacity
                  style={styles.threadMain}
                  onPress={() => {
                    onSelectThread(item.id);
                    onClose();
                  }}
                >
                  <Text
                    style={[
                      styles.threadTitle,
                      isActive && styles.threadTitleActive,
                    ]}
                    numberOfLines={1}
                  >
                    {item.title}
                  </Text>
                  <Text style={styles.threadDate}>
                    {new Date(item.updatedAt).toLocaleString('id-ID')}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => confirmDelete(item)}
                  style={styles.deleteBtn}
                >
                  <Text style={styles.deleteBtnText}>Hapus</Text>
                </TouchableOpacity>
              </View>
            );
          }}
        />
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F9FAFB' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: { fontSize: 17, fontWeight: '700', color: '#111827' },
  closeBtn: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  closeBtnText: { fontSize: 13, fontWeight: '600', color: '#374151' },
  newBtnWrapper: { padding: 16, paddingBottom: 8 },
  newBtn: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  newBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
  list: { padding: 16, paddingTop: 8, gap: 10 },
  threadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  threadRowActive: {
    borderColor: '#2563EB',
    backgroundColor: '#EFF6FF',
  },
  threadMain: { flex: 1, marginRight: 10 },
  threadTitle: { fontSize: 14, fontWeight: '600', color: '#111827' },
  threadTitleActive: { color: '#1D4ED8' },
  threadDate: { fontSize: 11, color: '#6B7280', marginTop: 2 },
  deleteBtn: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  deleteBtnText: { fontSize: 12, fontWeight: '600', color: '#B91C1C' },
});
