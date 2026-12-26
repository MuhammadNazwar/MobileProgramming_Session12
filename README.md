# Session 12 - Aplikasi Klien AI Multi-Model

## 1. Identitas Mahasiswa
**Muhammad Nazwar Abdillah Putra** - 41155050240029

## 2. Deskripsi Proyek
<p align="justify">
Aplikasi Klien AI Multi-Model merupakan proyek pengembangan aplikasi mobile menggunakan framework React Native dan Expo dengan bahasa pemrograman TypeScript. Praktikum ini menerapkan konsep <strong>BYOK (Bring Your Own Key)</strong> untuk berinteraksi langsung dengan beberapa penyedia model AI sekaligus (Google Gemini, OpenAI ChatGPT, dan Anthropic Claude) dalam satu antarmuka yang seragam menggunakan <strong>Vercel AI SDK</strong>.
</p>
<p align="justify">
Arsitektur aplikasi memisahkan secara jelas lapisan penyimpanan kunci aman (<code>expo-secure-store</code> di tingkat Keychain/Keystore OS), database riwayat obrolan lokal (<code>expo-sqlite</code> untuk tabel <code>threads</code> dan <code>messages</code>), serta router adaptor API multi-provider yang dilengkapi sanitasi pesan error agar API Key tidak pernah bocor ke log maupun UI. Balasan dari AI dirender menggunakan komponen khusus berbasis <code>react-native-markdown-display</code> lengkap dengan blok kode dan tombol <strong>Salin</strong> satu ketukan menggunakan <code>expo-clipboard</code>.
</p>

## 3. Fitur Utama
- **Multi-Model AI Selector:** Pemilih model berbentuk *horizontal pill selector* untuk berpindah secara instan antara **Gemini 3.5 Flash-Lite** (default / Free Tier), **GPT-4o**, dan **Claude 3.5 Sonnet**.
- **Penyimpanan BYOK Terenkripsi:** API Key setiap provider disimpan secara terenkripsi di tingkat sistem operasi (Keychain iOS / Keystore Android) menggunakan `expo-secure-store`, bukan di database SQLite biasa.
- **Database Lokal SQLite:** Menyimpan daftar sesi percakapan (`threads`) dan seluruh riwayat pesan (`messages`) secara lokal menggunakan `expo-sqlite` dengan relasi `FOREIGN KEY ... ON DELETE CASCADE`.
- **Manajemen Sesi Percakapan:** Modal riwayat sesi untuk membuat percakapan baru, berpindah antar sesi, memperbarui judul sesi otomatis dari pesan pertama, serta menghapus sesi beserta seluruh pesannya.
- **Isolasi & Sanitasi Keamanan API Key:** API Key tidak pernah disimpan secara persisten di state React maupun parameter UI, melainkan diambil sesaat sebelum request, dan seluruh pesan error disanitasi dari pola `sk-...`, `AIza...`, serta `Bearer ...` sebelum dicatat atau ditampilkan.
- **Rich Markdown & Copy Code Block:** Balasan AI dirender dengan format teks kaya (heading, bold, list, inline code, blockquote, tabel) serta blok kode khusus dengan tombol **Salin** berbasis `expo-clipboard`.
- **Optimistic UI & Penanganan Keyboard:** Pesan pengguna langsung tampil dan tersimpan ke SQLite sebelum balasan AI tiba, dilengkapi indikator loading, auto-scroll `FlatList`, serta `KeyboardAvoidingView` dan `SafeAreaView`.

## 4. Teknologi yang Digunakan
| Teknologi | Kegunaan |
|---|---|
| React Native | Framework untuk pengembangan aplikasi mobile |
| Expo | Platform dan tool untuk mempermudah pengembangan serta menjalankan aplikasi React Native |
| TypeScript (`.ts` / `.tsx`) | Bahasa pemrograman untuk implementasi logika, tipe data, dan komponen aplikasi |
| `expo-secure-store` | Menyimpan API Key pengguna secara terenkripsi di tingkat OS (Keychain/Keystore) |
| `expo-sqlite` | Database lokal untuk menyimpan sesi percakapan (`threads`) dan pesan (`messages`) |
| Vercel AI SDK (`ai`, `@ai-sdk/google`, `@ai-sdk/openai`, `@ai-sdk/anthropic`) | Menyeragamkan antarmuka request dan response antar penyedia AI (Google, OpenAI, Anthropic) |
| `react-native-markdown-display` | Merender balasan AI dalam format Markdown (heading, list, tabel, blok kode) |
| `expo-clipboard` | Menyalin isi blok kode dari balasan AI ke clipboard dengan satu ketukan |
| `react-native-safe-area-context` | Menangani area aman layar (*safe area*) pada perangkat Android dan iOS |
| `punycode` | Polyfill modul standar yang dibutuhkan `markdown-it` pada runtime React Native |
| VS Code / VSCodium | Code editor untuk menulis dan mengelola kode program |
| Node.js & npm | Lingkungan runtime dan pengelolaan dependency proyek |

## 5. Cara Instalasi dan Menjalankan Aplikasi
**Persyaratan:**
- Node.js (LTS) dan npm.
- Expo CLI melalui `npx`.
- VS Code / VSCodium atau code editor lainnya.
- Aplikasi **Expo Go** pada perangkat Android/iOS (atau emulator Android).
- Minimal satu API Key dari penyedia AI (disarankan **Google Gemini API Key** gratis dari [Google AI Studio](https://aistudio.google.com/)).

**Langkah-langkah instalasi:**
1. Clone repository dari GitHub.
   ```bash
   git clone https://github.com/MuhammadNazwar/MobileProgramming_Session12.git
   ```
2. Masuk ke direktori proyek.
   ```bash
   cd MobileProgramming_Session12
   ```
3. Instal seluruh dependency yang dibutuhkan.
   ```bash
   npm install
   ```
4. *(Opsional)* Verifikasi tipe TypeScript.
   ```bash
   npx tsc --noEmit
   ```
5. Jalankan aplikasi menggunakan Expo.
   ```bash
   npx expo start
   ```
   *(Jika HP dan komputer berada di jaringan berbeda, gunakan `npx expo start --tunnel`)*
6. Setelah Expo berhasil dijalankan, scan QR Code menggunakan aplikasi **Expo Go** pada perangkat Android/iOS Anda.
7. Buka menu **API Keys** di pojok kanan atas, masukkan API Key Google Gemini (`AIza...`), tekan **Simpan Key**, lalu kembali ke layar chat untuk mulai bercakap-cakap dengan AI.

## 6. Repository
**File utama:**
| Nama File | Keterangan |
|---|---|
| `App.tsx` | Entry point aplikasi yang menginisialisasi SQLite, mengelola state sesi (`threads`), dan navigasi antar layar |
| `src/types/chat.ts` | Definisi tipe data TypeScript (`AIProvider`, `Thread`, dan `Message`) |
| `src/constants/models.ts` | Daftar konfigurasi model AI (`Gemini 3.5 Flash-Lite`, `GPT-4o`, `Claude 3.5 Sonnet`) dan informasi provider |
| `src/services/keyStorage.ts` | Lapisan penyimpanan aman BYOK berbasis `expo-secure-store` (simpan, ambil, cek, dan hapus API Key) |
| `src/services/aiClient.ts` | Router multi-model berbasis Vercel AI SDK lengkap dengan fungsi `sanitizeErrorMessage` |
| `src/db/database.ts` | Lapisan database lokal `expo-sqlite` untuk inisialisasi tabel serta CRUD `threads` dan `messages` |
| `src/components/MarkdownMessage.tsx` | Komponen renderer Markdown untuk balasan AI beserta `CodeBlock` dan tombol **Salin** |
| `src/components/ThreadsModal.tsx` | Modal riwayat sesi percakapan untuk membuat, memilih, dan menghapus sesi |
| `src/screens/ChatScreen.tsx` | Layar obrolan utama dengan pemilih model, `FlatList` auto-scroll, dan integrasi SQLite |
| `src/screens/SettingsScreen.tsx` | Layar pengaturan API Keys (BYOK) untuk Google Gemini, OpenAI, dan Anthropic |
| `app.json` | File konfigurasi Expo beserta plugin `expo-sqlite` dan `expo-secure-store` |
| `package.json` | File yang berisi informasi proyek, dependency, dan script perintah aplikasi |
| `tsconfig.json` | File konfigurasi TypeScript (`strict: true`) |
| `README.md` | Dokumentasi lengkap proyek |

## 7. Download Aplikasi
Anda dapat mengunduh source code proyek atau file installer aplikasi melalui tautan di bawah ini:

- **Download Source Code (ZIP):**  
  [![Download Source Code](https://img.shields.io/badge/Download-Source%20Code%20(.zip)-0284c7?style=for-the-badge&logo=github)](https://github.com/MuhammadNazwar/MobileProgramming_Session12/archive/refs/heads/main.zip)
- **Download APK Android (GitHub Releases):**  
  [![Download APK](https://img.shields.io/badge/Download-APK%20Android-16a34a?style=for-the-badge&logo=android)](https://github.com/MuhammadNazwar/MobileProgramming_Session12/releases/latest)

**Catatan cara penggunaan file unduhan:**
1. **Via APK (Releases):** Unduh file `.apk` dari halaman [Releases](https://github.com/MuhammadNazwar/MobileProgramming_Session12/releases), aktifkan izin *Install from Unknown Sources* di perangkat Android Anda, lalu instal aplikasi.
2. **Via Source Code + Expo Go:** Ekstrak file `.zip`, jalankan `npm install` dan `npx expo start`, lalu scan QR Code menggunakan aplikasi **Expo Go**.

## 8. Dokumentasi dan Demo
### A. Tampilan
<img width="1080" height="2400" alt="image" src="https://github.com/user-attachments/assets/3862a613-ccee-4516-8f47-5a15b6e57436" />
<img width="1080" height="2400" alt="image" src="https://github.com/user-attachments/assets/0355f310-6c2e-4042-af07-51da3eea3620" />
<img width="720" height="1600" alt="image" src="https://github.com/user-attachments/assets/7f0fc77f-8eb1-4847-b5ab-b63f8c7bf61c" />

### B. Histori Percakapan & API Key
<img width="1080" height="2400" alt="image" src="https://github.com/user-attachments/assets/0976c6b9-55db-4f4f-a0f9-973c75d259ab" />
<img width="720" height="1600" alt="image" src="https://github.com/user-attachments/assets/b88fe498-f3d2-4aa0-bc22-e0f564314dcc" />

---

## Kesimpulan
<p align="justify">
Melalui praktikum Session 12 ini, mahasiswa dapat memahami arsitektur aplikasi klien AI multi-model berbasis React Native, Expo, dan TypeScript dengan pendekatan BYOK (Bring Your Own Key). Pemisahan lapisan antara penyimpanan aman <code>expo-secure-store</code>, database lokal <code>expo-sqlite</code>, serta router multi-provider menggunakan Vercel AI SDK menjadikan kode lebih terstruktur, aman, dan mudah dikembangkan saat model AI baru dirilis.
</p>
<p align="justify">
Selain itu, praktikum ini juga melatih praktik keamanan penting pada aplikasi mobile—seperti isolasi API Key dari state UI dan sanitasi pesan error—serta peningkatan pengalaman pengguna melalui rendering Markdown yang kaya dan tombol salin blok kode berbasis <code>expo-clipboard</code>.
</p>
