# Instruksi Agent — CRUSTVFT

## Cara kerja

- Tangani tugas langsung sebagai **single agent** di worktree dan branch yang sedang diberikan. Jangan mendelegasikan ke Orca, subagent, atau agent lain; jangan membuat, berpindah ke, atau mengedit worktree lain.
- Sebelum mengubah file, periksa `git status --short --branch` dan pertahankan perubahan pengguna. Jangan berpindah branch, merge, rebase, push, reset, clean, atau menghapus branch/worktree kecuali pengguna meminta secara eksplisit.
- Jangan membuat commit kecuali diminta. Jika instruksi/status repo bertentangan, lindungi pekerjaan pengguna dan laporkan konflik sebelum mengambil tindakan destruktif.
- Ambil inisiatif untuk implementasi mekanis; tanyakan pengguna bila ada keputusan produk/desain penting yang belum jelas. Laporkan asumsi yang memengaruhi hasil.
- Lakukan pemeriksaan mandiri setelah implementasi. Jangan mengklaim build, test, playtest, screenshot, atau review berhasil tanpa benar-benar menjalankannya dan mencatat hasil.

## Sumber kebenaran

- `docs/TECHSTACK.md` menetapkan pilihan stack dan tooling; `package.json` menunjukkan dependency serta perintah yang tersedia. Periksa keduanya sebelum mengusulkan atau memakai library/tool.
- `default.project.json` menetapkan pemetaan source/build ke Roblox services. Ikuti konfigurasi yang ada; jangan mengasumsikan struktur lain.
- Koordinasikan perubahan file bersama di dalam satu sesi, terutama dependency/lockfile, konfigurasi Rojo/TypeScript, serta modul `shared`.

## Pemilihan skill

- Untuk setiap tugas Roblox, baca `roblox-collaboration-mode` terlebih dahulu. Lalu baca `SKILL.md` domain yang cocok dengan pemicu tugas sebelum mengikuti panduannya. Jika skill yang dirujuk tidak tersedia, sebutkan keterbatasannya dan lanjutkan dengan instruksi proyek yang relevan.
- Baca `roblox-architecture` saat menentukan kepemilikan fitur, lokasi kode, lifecycle, startup, struktur, atau batas client-server.
- Baca skill sesuai cakupan:
  - `roblox-input` untuk input lintas perangkat; `roblox-camera` untuk kamera kustom; `roblox-gui` untuk HUD, menu, prompt, atau kontrol layar.
  - `roblox-networking` dan `roblox-security` saat menangani remotes, data client, otoritas game, progres, ekonomi, pembelian, permission, atau potensi exploit.
  - `roblox-data` untuk save pemain/schema/migrasi/session locks; `roblox-server-data` untuk leaderboard atau state lintas server; `roblox-monetization` untuk pembelian/receipt; `roblox-cloud` untuk Open Cloud/webhook/OAuth/HTTP.
  - `roblox-game-design` untuk core loop, tutorial, level, atau game feel; `roblox-player-psychology` untuk onboarding, reward, streak, pricing, atau perilaku pemain.
  - `roblox-animation-vfx` untuk animasi/efek; `roblox-audio` untuk audio; `roblox-building` untuk map/prop/geometri; `roblox-npc-ai` untuk AI NPC; `roblox-lighting` untuk lighting; `roblox-performance` untuk profiling/optimasi; `roblox-localization` untuk terjemahan.
  - `roblox-tooling` untuk Rojo, dependency, build, test tooling, atau CI; `roblox-luau-patterns` untuk lifecycle, scheduling, retry, error handling, atau cleanup; `roblox-luau-core` untuk semantik/sintaks Luau; `roblox-luau-types` untuk anotasi tipe Luau.
  - `typescript-expert` untuk desain tipe/API kompleks, error compiler, atau konfigurasi TS. Periksa `package.json` dan `tsconfig.json`; pastikan saran kompatibel dengan roblox-ts dan runtime Roblox.
  - `roblox-studio-mcp` untuk inspeksi, playtest, screenshot, atau operasi Roblox Studio; `roblox-publish-checklist` sebelum menilai atau melakukan rilis.
  - `code-review` untuk review perubahan; `diagnosing-bugs` untuk bug/regresi; `research` untuk verifikasi dokumentasi/sumber eksternal; `tdd` bila pengguna meminta test-first atau tugas memang menambahkan test. Pastikan test runner tersedia sebelum menggunakannya.
- Jangan membaca semua skill sekaligus; ikuti hanya pemicu yang relevan. Untuk perubahan UI Roblox, gunakan `roblox-gui`; untuk UX visual yang substansial, tambahkan `impeccable` dan adaptasikan panduannya ke Roblox Instances/React for Roblox, bukan asumsi DOM/CSS web.

## Implementasi Roblox

- Ikuti pembagian `src/client`, `src/server`, dan `src/shared`. Tempatkan kode sesuai lokasi eksekusinya dan periksa pemetaan Rojo sebelum memindahkan file.
- Server adalah otoritas untuk progres, ekonomi, penyimpanan, pembelian, dan state penting. Validasi semua data dari client; client hanya meminta aksi dan server memutuskan hasil yang berdampak pada game.
- Gunakan pola dan dependency yang sudah ada. Jangan menambah package, mengubah versi, atau menciptakan design token/kontrak UI baru tanpa kebutuhan jelas.
- Jangan mengedit output compiler/build secara manual: `out/`, `build/`, serta file runtime roblox-ts yang dihasilkan di `include/`.

## Aturan Pembuatan UI

- **Framework & Runtime**: Gunakan **React for Roblox** (`@rbxts/react`, `@rbxts/react-roblox`) dengan file `.tsx`. Selalu gunakan Roblox GUI Instances (`frame`, `textlabel`, `textbutton`, `canvasgroup`, `scrollingframe`, dll.). Dilarang mengasumsikan elemen web/DOM (`<div>`, `<span>`, CSS web).
- **State & Motion**:
  - Gunakan **Charm** (`@rbxts/charm`, `@rbxts/react-charm`) untuk reactive state management UI bersama.
  - Gunakan **Ripple** (`@rbxts/ripple`, `@rbxts/react-ripple`) untuk spring physics, transisi interaksi (hover, press, enter/exit), dan animasi.
- **Struktur Komponen**:
  - Tempatkan komponen yang dapat dipakai ulang (*reusable*) di `src/client/ui/components/`.
  - Tempatkan UI spesifik fitur di dalam direktori fitur client terkait (misalnya `src/client/features/hud/` atau `src/client/features/<feature>/ui/`).
  - Bangun UI dengan komponen kustom sendiri dan fondasi CRUST Design System (design token menyusul); jangan mengimpor UI kit pihak ketiga.
- **Preview & Pengujian**: Gunakan **UI Labs** (`@rbxts/ui-labs`) untuk membuat story preview dan pengujian visual komponen secara terisolasi.
- **Responsivitas & Layout**:
  - Terapkan prinsip *mobile-first* (uji terlebih dahulu pada layar ponsel terkecil beserta kontrol sentuh).
  - Tempatkan elemen interaktif di dalam batas `CoreUISafeInsets` / `ScreenInset` agar tidak tumpang tindih dengan TopBar Roblox, Dynamic Thumbstick, Jump Button, atau Chat.
  - Gunakan `UDim2`, `UIAspectRatioConstraint`, `UISizeConstraint`, serta UI Layout Roblox (Flex/List) untuk tata letak yang fleksibel.
- **Batas Otoritas & Lifecycle**:
  - UI adalah murni layer presentasi (*view*). UI tidak boleh memegang otoritas atas progres, ekonomi, atau penyimpanan. Interaksi yang berdampak pada game harus dikirimkan ke server melalui networking.
  - Pastikan setiap screen/komponen membersihkan koneksi, timer, atau listener saat unmount untuk mencegah kebocoran memori (memory leaks).

## Verifikasi dan laporan

- Setelah perubahan TypeScript, jalankan `npm run typecheck` jika dependency tersedia.
- Untuk perubahan compiler, source mapping, atau konfigurasi project, jalankan `npm run build:all` jika toolchain tersedia. Untuk perubahan lain, jalankan pemeriksaan relevan yang didefinisikan repo.
- Untuk perubahan Roblox runtime, gunakan Roblox Studio MCP bila tersedia dan relevan; jika tidak tersedia, jelaskan bahwa playtest belum diverifikasi.
- Setelah perubahan, lakukan pemeriksaan mandiri terhadap spesifikasi dan diff. Laporkan ringkasan, file/area yang berubah, pemeriksaan beserta hasilnya, dan keterbatasan/risiko yang belum terselesaikan.
