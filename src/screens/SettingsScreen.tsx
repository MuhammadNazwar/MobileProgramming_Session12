import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PROVIDERS } from '../constants/models';
import { AIProvider } from '../types/chat';
import {
  deleteApiKey,
  hasApiKey,
  saveApiKey,
} from '../services/keyStorage';

interface SettingsScreenProps {
  onBack: () => void;
}

export default function SettingsScreen({ onBack }: SettingsScreenProps) {
  const [savedStatus, setSavedStatus] = useState<Record<AIProvider, boolean>>({
    openai: false,
    anthropic: false,
    google: false,
  });

  // Draft input sementara; dikosongkan segera setelah disimpan agar API Key tidak bertahan di state React
  const [draftKeys, setDraftKeys] = useState<Record<AIProvider, string>>({
    openai: '',
    anthropic: '',
    google: '',
  });

  const refreshStatus = async () => {
    const [openai, anthropic, google] = await Promise.all([
      hasApiKey('openai'),
      hasApiKey('anthropic'),
      hasApiKey('google'),
    ]);
    setSavedStatus({ openai, anthropic, google });
  };

  useEffect(() => {
    refreshStatus();
  }, []);

  const handleSave = async (provider: AIProvider, providerName: string) => {
    const value = draftKeys[provider].trim();
    if (!value) {
      Alert.alert('Input Kosong', `Masukkan API Key untuk ${providerName}.`);
      return;
    }

    try {
      await saveApiKey(provider, value);
      setDraftKeys((prev) => ({ ...prev, [provider]: '' }));
      await refreshStatus();
      Alert.alert(
        'Tersimpan',
        `API Key ${providerName} berhasil disimpan secara aman.`
      );
    } catch {
      Alert.alert('Gagal', `Tidak dapat menyimpan API Key ${providerName}.`);
    }
  };

  const handleDelete = (provider: AIProvider, providerName: string) => {
    Alert.alert(
      'Hapus API Key',
      `Yakin ingin menghapus API Key ${providerName}?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            await deleteApiKey(provider);
            await refreshStatus();
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backBtnText}>← Kembali</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pengaturan API Keys</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.securityBanner}>
          <Text style={styles.securityTitle}>Penyimpanan BYOK Terenkripsi</Text>
          <Text style={styles.securityText}>
            API Key Anda disimpan secara terenkripsi di tingkat sistem operasi
            (Keychain / Keystore) melalui expo-secure-store, bukan di database
            SQLite.
          </Text>
        </View>

        {PROVIDERS.map((provider) => {
          const isSaved = savedStatus[provider.id];
          return (
            <View key={provider.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.providerName}>{provider.name}</Text>
                <View
                  style={[
                    styles.statusBadge,
                    isSaved ? styles.statusSaved : styles.statusEmpty,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      isSaved ? styles.statusTextSaved : styles.statusTextEmpty,
                    ]}
                  >
                    {isSaved ? 'Tersimpan' : 'Belum diatur'}
                  </Text>
                </View>
              </View>

              <Text style={styles.providerDesc}>{provider.description}</Text>
              <Text style={styles.tierNote}>{provider.tierNote}</Text>

              <TextInput
                style={styles.input}
                placeholder={
                  isSaved
                    ? 'Masukkan key baru untuk mengganti...'
                    : provider.placeholder
                }
                placeholderTextColor="#9CA3AF"
                value={draftKeys[provider.id]}
                onChangeText={(text) =>
                  setDraftKeys((prev) => ({ ...prev, [provider.id]: text }))
                }
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
              />

              <View style={styles.actions}>
                <TouchableOpacity
                  onPress={() => handleSave(provider.id, provider.name)}
                  style={styles.saveBtn}
                >
                  <Text style={styles.saveBtnText}>
                    {isSaved ? 'Perbarui Key' : 'Simpan Key'}
                  </Text>
                </TouchableOpacity>

                {isSaved && (
                  <TouchableOpacity
                    onPress={() => handleDelete(provider.id, provider.name)}
                    style={styles.deleteBtn}
                  >
                    <Text style={styles.deleteBtnText}>Hapus</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F9FAFB' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  backBtn: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  backBtnText: { fontSize: 13, fontWeight: '600', color: '#374151' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#111827' },
  headerSpacer: { width: 68 },
  content: { padding: 16, gap: 14 },
  securityBanner: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderRadius: 12,
    padding: 14,
  },
  securityTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E40AF',
    marginBottom: 4,
  },
  securityText: {
    fontSize: 13,
    lineHeight: 19,
    color: '#1E3A8A',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  providerName: { fontSize: 15, fontWeight: '700', color: '#111827' },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },
  statusSaved: { backgroundColor: '#DCFCE7' },
  statusEmpty: { backgroundColor: '#F3F4F6' },
  statusText: { fontSize: 11, fontWeight: '600' },
  statusTextSaved: { color: '#166534' },
  statusTextEmpty: { color: '#6B7280' },
  providerDesc: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 4,
  },
  tierNote: {
    fontSize: 12,
    color: '#2563EB',
    fontWeight: '500',
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: '#111827',
    marginBottom: 12,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  saveBtn: {
    flex: 1,
    backgroundColor: '#2563EB',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveBtnText: { color: '#FFFFFF', fontWeight: '600', fontSize: 14 },
  deleteBtn: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  deleteBtnText: { color: '#B91C1C', fontWeight: '600', fontSize: 14 },
});
