# CRUST — Master Blueprint Pengembangan Produk Skripsi (Versi 3: roblox-ts + React + Charm + Ripple + UI Labs)

> **Revisi teknologi dan keputusan arsitektur: 18 Oktober 2026.** Pengembang telah menetapkan **roblox-ts (TypeScript)** sebagai bahasa sumber, **React** untuk antarmuka Roblox, **Charm** sebagai state management, **Ripple** sebagai animasi UI, serta **custom UI template/design system** yang akan dibuat sendiri. **UI Labs** dipakai untuk preview dan pengembangan komponen UI secara terisolasi. Workflow coding menggunakan **OpenCode + Orca**. Ini adalah **keputusan teknologi**, **bukan klaim bahwa paket-paket tersebut telah terpasang atau kode sudah mengimplementasikannya**. Struktur source, versi dependency, package manager, konfigurasi build/sinkronisasi, dan kompatibilitas package perlu diaudit sebelum instalasi atau perubahan kode.


**Ruang lingkup pembaruan v3:** hanya keputusan stack, organisasi kode React/Charm/Ripple, alur UI Labs, standar custom design system, kualitas implementasi UI, backlog, dan panduan AI coding agent. **Empat zona, delapan indikator berpikir spasial, sasaran pedagogis, dan rancangan penelitian tidak diubah.**

**Dokumen kerja turunan dari proposal**: *Pengembangan CRUST: Creative Roblox Universe for Spatial Thinking Berbasis Virtual Field Trip untuk Meningkatkan Kemampuan Berpikir Spasial pada Materi Vulkanisme* (Agustus 2026, 83 halaman).

**Status dokumen**: analisis dan rekomendasi pengembangan, **bukan** revisi proposal resmi. Seluruh perluasan fitur dan penyesuaian instrumen perlu dikonfirmasi dengan pembimbing/validator. Dokumen ini disusun tanpa mengaudit source code Roblox aktual, sebab yang tersedia baru proposal dan gambar storyboard. Informasi teknologi roblox-ts + React berasal dari konfirmasi pengembang, sedangkan detail implementasi di bawah adalah **usulan**, bukan temuan tentang keadaan repository.

## A. Gambaran produk dan keluaran penelitian

**Produk inti**: lingkungan geografi 3D di Roblox, digunakan sebagai kunjungan lapangan virtual tentang fenomena vulkanisme dengan empat zona: laboratorium geospasial makro, agro-vulkanik (lereng bawah/pascavulkanisme), pendakian (lereng menengah/pravulkanisme), dan morfologi kawah (puncak). Mendukung smartphone dan komputer, single-player dan multiplayer; koneksi internet wajib. Fokus utama adalah kemampuan berpikir spasial, bukan sekadar pembelajaran hafalan istilah atau entertainment.

**Empat keluaran penelitian yang harus terlacak**:
1. Produk CRUST yang dapat dimainkan sampai selesai;
2. Kelayakan menurut ahli media dan ahli materi;
3. Kepraktisan menurut uji coba/respons siswa (serta guru menurut prosedur penelitian);
4. Evaluasi efektivitas melalui pretest–posttest atas kemampuan berpikir spasial.

**Ukuran keberhasilan engineering**: setiap indikator mempunyai adegan 3D, observasi relevan, tugas investigasi, umpan balik dan jejak di LKPD; akses mobile/desktop teruji; tidak ada hambatan teknis yang menghentikan sesi kelas.

## B. Prinsip yang membedakan VFT dari museum virtual

- Setiap zona harus memiliki **fenomena → pertanyaan investigasi → bukti visual/spasial → tindakan siswa → simpulan/pencatatan LKPD**.
- Panel narasi menjadi sumber referensi, bukan satu-satunya aktivitas; siswa perlu aktif menganalisis.
- Navigasi bebas dilayani oleh jalur rekomendasi, tujuan berurutan, peta, teleport untuk aksesibilitas, dan pengingat tugas (hindari tersesat).
- Bedakan **model konseptual** dari **visualisasi presisi atau peringatan bahaya nyata**; simulasi bukan prediksi mitigasi operasional.
- Desain dimulai dari instrumen ukur: jika soal menuntut membaca gradien, zona bahaya dan alur lahar, aktivitas tersebut harus tersedia dalam pengalaman belajar.

## C. Usulan alur pengalaman pengguna (70 menit eksplorasi sesuai modul ajar)

1. **Masuk / Spawn / Orientasi (±5 menit)**: sambutan, tujuan, kontrol perangkat, peta zona, tes coba interaksi, pilih mode panduan; tidak mengumpulkan identitas pribadi.
2. **Laboratorium — pengantar (±8 menit)**: vulkanisme, intrusi/ekstrusi, tipe gunung, peta pola tektonik; set investigasi kelas dan pertanyaan kunci.
3. **Zona agro-vulkanik (±12 menit)**: manifestasi pascavulkanisme, endapan, pemanfaatan lahan; survei lingkungan, kesuburan, jalur lahar, kelompok wilayah.
4. **Zona pendakian (±15 menit)**: tanda aktivitas vulkanik; elevasi-vegetasi-temperatur, alur sungai dan bahaya, pengukuran jarak.
5. **Zona puncak (±18 menit)**: kawah/kaldera, penampang struktur gunung, perbandingan strato-perisai, area bahaya dan lokasi berada di dalam/luar cakupan.
6. **Laboratorium — sintesis (±7 menit)**: Ring of Fire, hubungan lempeng-gunung api, analogi spasial antarlokasi dan penyelesaian observasi.
7. **Buffer ±5 menit** untuk kendala jaringan/aksesibilitas. Total waktu desain ±70 menit, **bukan** ukuran empiris; perlu pilot test.

Masing-masing siswa bisa bebas kembali ke zona yang telah diperkenalkan. Bila waktu sempit, setiap aktivitas inti harus dapat diselesaikan dalam satu rute sederhana.

## D. Spesifikasi empat zona

### Z0. Laboratorium Geospasial Makro
- **Wajib dari proposal**: konsep makro vulkanisme, pola persebaran Ring of Fire, tipe letusan, lingkungan ruang analisis 3D.
- **Rancangan interaksi**: globe/peta tematik dengan lapisan batas lempeng dan lokasi gunung api; toggling lapisan; panel model tipe stratovolcano vs shield; penampang 3D yang bisa dirotasi; meja interpretasi kasus.
- **Tugas siswa**: menandai pola deretan gunung api; menghubungkan batas subduksi dan lokasi gunung; membandingkan dua lokasi secara analogis, misalnya kesamaan konfigurasi jalur evakuasi.
- **Pencegahan miskonsepsi**: tidak semua gunung api terjadi pada batas lempeng (hotspot); Ring of Fire bukan satu garis identik tanpa variasi.
- **Hasil belajar**: spatial association, pattern, analogy, comparison.

### Z1. Agro-Vulkanik / Lereng Bawah
- **Wajib**: mata air panas, endapan vulkanik, perkebunan/kesuburan.
- **Interaksi**: hotspot gejala pascavulkanisme; layer endapan abu–tutupan lahan; model sungai/lembah; tugas identifikasi hubungan sebaran endapan dan pemanfaatan lahan.
- **Penambahan untuk selaras kisi-kisi**: peta zonasi skenario bahaya, posisi permukiman, jalur aliran lahar; siswa melakukan pengelompokan berdasarkan geometri bentang lahan dan informasi kebencanaan.
- **Pencegahan miskonsepsi**: lereng/area perbukitan bukan selalu aman; kesuburan dipengaruhi proses dan faktor lain, tidak otomatis tinggi seketika setelah abu jatuh.
- **Hasil belajar**: region/group, spatial association, spatial sequence, proximity.

### Z2. Pendakian / Lereng Menengah
- **Wajib**: suhu naik sebagai salah satu kemungkinan tanda aktivitas, aliran sungai mengering, gempa ringan; perubahan elevasi/vegetasi; tremor yang berubah sesuai ilustrasi kedekatan.
- **Interaksi**: jalur mendaki dengan titik elevasi, sampel vegetasi, indikator pengamatan; peta lintasan sungai dari hulu ke hilir; pengukur jarak atau penanda radius skenario.
- **Tugas**: menyusun urutan perubahan karakter bentang alam dan urutan lintasan aliran lahar; membedakan faktor kedekatan dengan faktor topografi dan arah bahaya.
- **Pencegahan miskonsepsi**: gejala pravulkanisme tak universal/tidak pasti; suhu udara pada ketinggian lazimnya menurun secara umum, sedangkan anomali panas vulkanik lokal dapat naik; intensitas gempa/risiko bukan semata fungsi jarak ke kawah.
- **Hasil belajar**: spatial sequence, proximity, region/group.

### Z3. Morfologi Kawah / Puncak
- **Wajib**: dapur magma, pipa kepundan, lubang letusan, kawah, kaldera, perbandingan strato/shield.
- **Interaksi**: mode potong melintang (cutaway) dengan label dapat diklik, model rotasi 360°, mode sebelum–sesudah, peta radius/area ancaman berlapis dan overlay permukiman; tombol panorama untuk membandingkan morfologi.
- **Tugas**: menemukan kawah di dalam kaldera pada model kasus yang tepat; mengidentifikasi fasilitas berada di dalam/luar cakupan bahaya; membandingkan lereng dan bentuk yang terbentuk melalui tipe erupsi/material yang berbeda.
- **Pencegahan miskonsepsi**: model gunung dan sistem magma disederhanakan secara ilmiah; tidak semua kawah aktif berada di dalam kaldera.
- **Hasil belajar**: enclosure, comparison, proximity.

## E. Traceability delapan indikator: proposal media versus kisi-kisi tes

| Indikator | Aktivitas media pada proposal | Tuntutan kisi-kisi tes | Solusi pengembangan yang direkomendasikan |
|---|---|---|---|
| Comparison | Bandingkan kecuraman strato dengan shield | Jenis erupsi dan karakteristik lava pembentuk morfologi | Bandingkan 3D **dan** jelaskan hubungan morfologi–viskositas–erupsi |
| Region/Group | Kelompokkan lembah bahaya dan perbukitan aman | Klasifikasi KRB I/II/III dari peta topografi/tutupan lahan | Tambahkan peta bahaya ilustratif dengan kriteria multivariabel; jangan gunakan kemiringan saja |
| Enclosure | Kawah aktif di dalam kaldera besar | Desa/infrastruktur berada dalam batas bahaya primer | Tambahkan overlay poligon/radius dan tugas memilih objek inside/outside |
| Proximity | Tremor, gemuruh makin kuat saat dekat puncak | Gas/abu dan jarak permukiman ke kawah | Tambahkan alat ukur jarak dan pembahasan sebaran bahaya bersyarat |
| Spatial Sequence | Urutan perubahan suhu dan vegetasi di pendakian | Urutan lintasan lahar dingin melalui lembah sungai | Tambahkan penelusuran jalur hulu→hilir dengan penanda urut |
| Spatial Association | Hubungan endapan abu dan perkebunan subur | Keterkaitan subduksi lempeng dan gunung api | Pertahankan observasi lokal, tambah overlay lempeng-gunung di lab |
| Spatial Pattern | Pola gunung api pada Ring of Fire | Pola linier Sumatera–Jawa dan penyebabnya | Fokus kasus Nusantara di peta makro disertai interpretasi |
| Spatial Analogy | Krakatau vs Santorini dan potensi tsunami | Transfer strategi evakuasi Merapi vs Semeru | Tambah dua peta kasus, komparasi konfigurasi topografi dan rute evakuasi; tsunami opsional |

**Interpretasi**: ini bukan klaim bahwa proposal salah. Ini adalah gap *alignment* antara kegiatan pembelajaran dan jenis kemampuan yang diuji. Gap menuntut desain aktivitas tambahan (dan bila perlu diskusi tentang instrumen) agar interpretasi hasil penelitian tidak rancu.

## F. Definisi fitur berdasarkan prioritas

### P0 — wajib agar produk sesuai proposal
1. World 3D empat zona, navigasi avatar, jalur masuk/keluar; kompatibel keyboard dan touch.
2. Tutorial kontrol dan tujuan belajar, papan penanda lokasi, peta/navigasi.
3. Panel materi dan referensi fakta ilmiah pada tiap zona, kredensial sumber visual.
4. Model & interaksi kawah–kaldera–struktur internal, endapan/pemanfaatan lahan, gejala pra dan pasca, peta Ring of Fire dan tipe vulkanisme.
5. Aktivitas belajar untuk seluruh delapan indikator (minimal satu yang relevan per indikator) dan kegiatan LKPD.
6. Dukungan eksplorasi mandiri serta beberapa pemain, sekaligus kontrol agar konten inti bisa diselesaikan dalam 70 menit.
7. Pengujian smartphone sungguhan, PC, beberapa klien multiplayer, jaringan sekolah, serta perbaikan bug kritis.
8. Dokumen panduan siswa dan guru, dokumentasi versi final dan change log.

### P1 — direkomendasikan demi kualitas pembelajaran dan reliabilitas
1. Penampang gunung bisa dirotasi dengan label dan timeline intrusi/ekstrusi.
2. Overlay peta bahaya, sungai/lahar, lempeng dan permukiman untuk menutup gap instrumen.
3. *Field notebook* per siswa berisi checklist observasi, bukan skor tes utama.
4. Interaksi berbasis data/konfigurasi sehingga materi bisa diubah tanpa menulis ulang skrip.
5. Fallback grafis rendah, tombol matikan efek partikel/suara, menu bantuan/tombol kembali ke hub.
6. Indikator progres, penanda tujuan berikutnya, panduan ketika tidak menemukan objek.

### P2 — opsional / jangan dibuat sebelum P0 dan P1 stabil
1. Sistem badge, item koleksi dekoratif, leaderboard kompetitif.
2. Pet erupsi, NPC kompleks, achievement, cutscene panjang.
3. Backend tambahan, akun pengguna eksternal, dashboard analytics atau LMS khusus.
4. Simulasi fisika magma numerik presisi, prosedur tanggap darurat real-time, weather system kompleks.
5. Open-world gunung sangat luas dengan rute panjang dan aset berat.

## G. Arsitektur implementasi — roblox-ts + React (revisi)

### G1. Stack yang sudah dipastikan dan yang belum

**Dikonfirmasi sebagai pilihan arsitektur oleh pengembang:** Roblox Studio sebagai engine/platform, **TypeScript** sebagai source code, **roblox-ts** sebagai compiler, **React** sebagai UI framework, **Charm** sebagai state management, **Ripple** sebagai UI animation library, **custom UI components dan design system** (bukan UI kit pihak ketiga), serta **UI Labs** sebagai lingkungan preview/test story komponen. AI coding: **OpenCode + Orca**.

**Package kandidat untuk stack tersebut (nama perlu dicocokkan dengan versi yang kompatibel):**

| Lapisan | Paket atau alat | Status |
|---|---|---|
| UI React | `@rbxts/react`, `@rbxts/react-roblox` | Arah implementasi; cek `package.json` |
| State reaktif | `@rbxts/charm` | **Dipilih**; instalasi belum diverifikasi |
| React–Charm | `@rbxts/react-charm` | **Dipilih sebagai adapter** bila sesuai versi |
| Shared state network | `@rbxts/charm-sync` | **Opsional**, hanya jika ada kebutuhan sync server→client |
| Motion | `@rbxts/ripple` | **Dipilih**; instalasi belum diverifikasi |
| React–Ripple | `@rbxts/react-ripple` | **Dipilih sebagai adapter** bila sesuai versi |
| UI preview | Plugin **UI Labs** di Roblox Studio | **Dipilih sebagai dev tool**; pemasangan belum diverifikasi |
| UI Labs utility | `@rbxts/ui-labs` | **Opsional** untuk story authoring/typing dalam roblox-ts |

**Belum diaudit:** versi paket/peer dependencies, framework gameplay, Rojo/sinkronisasi lain, package manager (npm/pnpm/yarn), networking, persistence, dan struktur repository. Jangan mengunci versi atau mengubah toolchain sebelum pemeriksaan konfigurasi.

**Perbedaan penting**: developer menulis `.ts`/`.tsx`; roblox-ts mentranspilasinya menjadi kode Luau yang dapat dijalankan di Roblox. Ini **bukan** rekomendasi menulis script Luau manual; output Luau adalah artefak build, bukan sumber utama yang diedit. React di sini ditujukan untuk UI **Roblox Instances**, **bukan** HTML/DOM React web.

### G2. Alur build dan integrasi Studio (konseptual)

```text
Source TypeScript (.ts) + TSX (.tsx)
      |
      v
roblox-ts compiler (rbxtsc)
      |
      v
Luau hasil build (generated: jangan diedit langsung)
      |
      v
Proses sinkronisasi atau build Roblox (contoh: Rojo, JIKA dipakai)
      |
      v
Roblox Studio (terrain, meshes, assets, uji runtime, publish)
```

Dukungan Rojo dipaparkan dokumentasi roblox-ts, tetapi **pengguna belum mengatakan bahwa CRUST menggunakan Rojo**. Jangan mengubah atau menambah tooling sinkronisasi sebelum repository aktual diperiksa.

### G3. Struktur source TypeScript yang disarankan (bukan struktur proyek aktual)

```text
src/
  client/
    main.client.ts                 # bootstrap pada client
    controllers/
      InteractionController.ts
      NavigationController.ts
      VirtualFieldTripController.ts
    ui/
      app.tsx                      # root React Roblox
      components/
        primitives/                # template UI sendiri; bukan UI kit eksternal
          Button.tsx
          Text.tsx
          Panel.tsx
          Icon.tsx
        common/
          Modal.tsx
          Tooltip.tsx
          ProgressBar.tsx
          InformationCard.tsx
      screens/
        WelcomeTutorial.tsx
        ZoneMap.tsx
        InformationPanel.tsx
        FieldNotebook.tsx
        AccessibilitySettings.tsx
        CompletionScreen.tsx
      hooks/
        useZoneProgress.ts
        useInteraction.ts
      state/                       # client signals/computed berbasis Charm
        navigation.ts
        ui.ts
        observation.ts
      animations/                  # preset Ripple; tanpa motion duplikat
        presets.ts
        usePanelMotion.ts
      theme/                       # CRUST Design System
        colors.ts
        typography.ts
        spacing.ts
        layout.ts
      stories/                     # UI Labs, hanya development
        Button.story.tsx
        InformationPanel.story.tsx
        FieldNotebook.story.tsx
  server/
    main.server.ts                 # server bootstrap
    services/
      InteractionService.ts       # validasi tindakan bersama
      SessionService.ts           # state per pemain
      ProgressService.ts          # progress terverifikasi
  shared/
    types/
      zones.ts
      interactions.ts
      spatial-indicators.ts
    data/
      zone-definitions.ts
      content-catalog.ts
      indicator-mapping.ts
    constants/
      learning-objectives.ts
      game-config.ts
```

**Catatan:** nama folder atau bootstrap client/server mengikuti konvensi yang dipilih tim dan hasil pemetaan roblox-ts/Rojo proyek sebenarnya. Jangan meminta agent merombak struktur repository yang sudah bekerja hanya untuk mengikuti contoh ini.

### G4. Batas tanggung jawab antar-lapisan

| Lapisan | Tanggung jawab | Implementasi yang disarankan |
|---|---|---|
| World | Terrain, model gunung, laboratorium, zona, objek observasi | Roblox Studio/Workspace; tidak harus didefinisikan semua lewat React |
| Client controllers | Deteksi interaksi, navigasi, kamera, event → state UI | TypeScript, `src/client` |
| Client state | Signals dan computed untuk UI, navigasi, observasi lokal | Charm dan React–Charm |
| React UI | Tutorial, panel materi, peta, notebook, status zona | TSX dan custom CRUST UI components |
| UI motion | Spring/tween transisi tanpa memengaruhi kebenaran data belajar | Ripple dan React–Ripple |
| Shared/domain | Data materi, tipe, ID zona, relasi indikator dan aktivitas | Modul TypeScript yang bisa dipakai client/server |
| Server | Otorisasi event multiplayer, validasi checkpoint, status sesi | TypeScript di `src/server` |
| Toolchain | Kompilasi + sinkronisasi hasil build ke Studio | roblox-ts; workflow sync diperiksa lebih lanjut |

**Server yang berwenang** untuk aksi yang memengaruhi state bersama/permainan. Tetapi informasi panel, animasi UI, dan pengaturan suara/aksesibilitas pribadi sebaiknya dikelola client. Progres pembelajaran adalah per siswa; jangan menganggap semua pemain dalam satu server menyelesaikan aktivitas bersamaan.

### G5. React untuk UI Roblox

Bila library yang dipakai adalah paket **`@rbxts/react`** dan **`@rbxts/react-roblox`**, root React biasanya dirender ke `PlayerGui` melalui renderer Roblox. **Ini contoh kemungkinan, bukan deklarasi package yang sudah terinstal.** Tidak ada HTML, CSS web, DOM, browser router, atau fetch API browser secara otomatis.

Komponen layar yang direkomendasikan:

| React Screen/Component | Tujuan pedagogis | Catatan UI |
|---|---|---|
| `WelcomeTutorial` | Tujuan VFT + cara mengendalikan avatar | Instruksi keyboard/touch sesuai perangkat |
| `ZoneMap` | Orientasi dan hubungan antararea | Peta dapat diakses tanpa kehilangan observasi |
| `InformationPanel` | Penjelasan konten berbasis ID interaksi | Sumber materi dan ringkasan visual |
| `FieldNotebook` | Checklist bukti observasi | Bukan nilai pretest/posttest penelitian |
| `ZoneProgress` | Menunjukkan progress tiap misi belajar | Hindari kompetisi/leaderboard akademik |
| `Settings` | Audio, kualitas visual, bantuan | Responsif untuk layar smartphone |
| `CompletionScreen` | Kesimpulan dan persiapan LKPD | Jelas membedakan misi dengan evaluasi formal |

**Prinsip implementasi React**: buat komponen presentasional yang menerima props terketik, pisahkan side effect dan komunikasi server dari logika render, lakukan subscription/unsubscription dengan benar pada hook/controller, dan hindari update global yang memaksa semua panel rerender ketika hanya satu interaksi berubah. **Charm adalah keputusan arsitektur**, tetapi jangan memigrasi semua state lokal React ke Charm: `useState`/`useReducer` tetap wajar untuk state sementara yang dimiliki satu komponen. **Ripple adalah library motion utama**; jangan membangun solusi animasi lain secara paralel tanpa alasan yang jelas.

### G5a. Kebijakan state: React lokal, Charm global, server otoritatif

- **React local state (`useState`/`useReducer`)**: hover, tab lokal, field/filter yang hanya dipakai satu layar, dialog sementara.
- **Charm signal**: `activeZone`, `activePanel`, `observedObjectIds`, `selectedLayer`, dan setting UI yang digunakan lintas komponen.
- **Charm computed**: nilai turunan seperti total observasi, indikator yang sudah disentuh, serta visibilitas navigasi; jangan menduplikasi derived state dalam beberapa store.
- **React–Charm**: komponen subscribe ke signal relevan; hindari membaca seluruh kumpulan state di semua komponen.
- **Server state**: validasi completion/checkpoint multiplayer, aksi dengan konsekuensi bersama, dan progres yang memerlukan otoritas server.
- **Charm Sync**: hanya jika memang diperlukan untuk memproyeksikan state server yang relevan ke client. Terapkan filter per pemain dan jangan replikasi data pribadi siswa secara terbuka.
- **Prinsip pedagogis**: `observation completed` di UI adalah feedback belajar, **bukan** otomatis skor pretest/posttest penelitian.

Contoh aliran data konseptual:

```text
Trigger objek di Workspace
    → Client controller / remote (sesuai validasi)
    → Charm signal atau hasil state server
    → React–Charm subscription
    → Custom React UI (panel, notebook, HUD)
    → Ripple motion untuk transisi visual
```

**Perhatian:** state yang dapat dimodifikasi client tidak boleh dipercaya oleh server untuk menentukan progres yang otoritatif. Skema state, API Charm, dan adapter versi aktual dikunci setelah audit dependency, bukan dengan menebak tanda tangan fungsi.

### G5b. Kebijakan motion: Ripple sebagai satu sumber utama

- **Komponen target**: tombol, panel materi, toast, modal, tab notebook, navigasi layar, progres observasi.
- **Preset animasi**: `quick`, `standard`, `gentle`, dan `reduced` (hanya rancangan token; angka final dikalibrasi lewat UI Labs dan uji perangkat).
- **Preferensi reduced motion**: alternatif tanpa gerak kompleks bagi pengguna yang membutuhkannya.
- **Perubahan state lebih dulu, animasi kemudian**: logika penyelesaian tugas tidak boleh bergantung pada animasi selesai tepat waktu.
- **Cleanup**: hentikan/lepaskan motion/subscription saat komponen unmount; hindari banyak per-frame updates ke Charm.
- **Kinerja**: animasi pada UI penting, bukan semua decorative elements; tes pada HP target dengan panel terbuka.
- `TweenService` tetap dapat dipakai untuk kasus Roblox yang sederhana di luar sistem UI, tetapi jangan menggandakan animasi UI React yang sudah diatur Ripple.

### G5c. Custom CRUST Design System

**Keputusan:** UI dibangun sebagai **template dan komponen milik proyek sendiri**. Tidak menggunakan Lattice UI, React Clean UI, Vela, Tailwind-like styling, atau UI kit eksternal sebagai fondasi tanpa keputusan baru.

**Fondasi desain yang perlu dibuat:**
- **Tokens**: warna, tipe/ukuran font, spacing, radius, outline, level elevasi visual, target interaksi sentuh, opacity, animasi standar.
- **Primitives**: `Button`, `Text`, `Panel`, `Icon`, `Spacer/Stack` (jika dibutuhkan).
- **Composites**: `Modal`, `Tooltip`, `ProgressBar`, `InfoCard`, `ZoneBreadcrumb`.
- **Screens**: `WelcomeTutorial`, `ZoneMap`, `InformationPanel`, `FieldNotebook`, `Settings`, `CompletionScreen`.
- **States**: default/hover/pressed/disabled/loading, teks panjang, kosong, selesai/belum, layar sempit, input mouse/touch.
- **Aturan reuse**: komponen presentasi tidak mengirim remote gameplay langsung; gunakan props terketik/callback dan controller yang jelas.
- **Aksesibilitas/ergonomi**: kontras yang terbaca, tekstur tidak terlalu ramai di balik panel, ukuran tombol sentuh memadai, audio opsional, UI tidak menutupi kontrol bawaan Roblox.

### G5d. UI Labs untuk pengembangan terisolasi (bukan runtime dependency produk)

**UI Labs adalah plugin Roblox Studio bergaya Storybook**. Tujuannya melihat dan menguji komponen UI dalam kondisi terkendali **tanpa harus memainkan seluruh VFT**. `@rbxts/ui-labs` dapat dipakai sebagai utility/type pendukung story di roblox-ts bila dibutuhkan; apakah masuk dev dependencies atau disertakan ke lingkungan story tergantung pipeline.

**Workflow UI per komponen**:
1. Buat satu komponen custom React dengan props terketik.
2. Buat story UI Labs (contoh penamaan `Button.story.tsx`, yang dikompilasi menjadi modul story Roblox).
3. Uji variasi default, pressed/disabled, teks panjang, nilai progress, dan state kosong.
4. Uji motion Ripple (mount/unmount, transisi, reduced motion) serta preview ukuran layar.
5. Integrasikan ke layar dan Charm state; ulangi pada Play Test perangkat nyata.
6. Jangan menganggap preview UI Labs cukup untuk menguji gameplay, networking, FPS di HP, ataupun pengalaman kelas.

**Catatan build:** story UI Labs adalah asset/tooling *development only*; pastikan organisasi output/sinkronisasi tidak mengekspos story yang tidak dibutuhkan ke experience publik. Lokasi modul story dan cara ditemukan plugin ditentukan setelah audit konfigurasi build.

**Dokumentasi:** https://ui-labs.luau.page/docs/stories/advanced/react ; https://github.com/PepeElToro41/ui-labs ; https://github.com/PepeElToro41/ui-labs-utils


### G6. Model data typed & content-driven

Aktivitas dapat dipetakan melalui ID stabil dan tipe TypeScript sehingga satu katalog menjadi sumber materi, UI, dan kaitan indikator:

```ts
export type ZoneId = "laboratory" | "agro" | "ascent" | "summit";

export type SpatialIndicator =
  | "comparison"
  | "region-group"
  | "enclosure"
  | "proximity"
  | "spatial-sequence"
  | "spatial-association"
  | "spatial-pattern"
  | "spatial-analogy";

export interface LearningInteraction {
  id: string;
  zone: ZoneId;
  title: string;
  description: string;
  indicators: SpatialIndicator[];
  activityId: string;
  sourceReference?: string;
}
```

Model data di atas adalah **skema konseptual** yang harus disesuaikan dengan fitur nyata; belum seluruh sistem definisi konten atau mekanisme networking dipastikan. Konten pedagogis dijaga terpisah dari komponen React dan mekanika dunia.

### G7. Aturan integrasi dengan LKPD dan penelitian

- Tidak semua observasi harus menjadi nilai di Roblox. Menurut proposal, pretest/posttest memakai formulir daring dan LKPD digital.
- React UI boleh menampilkan checklist dan umpan balik untuk pembelajaran, tetapi jangan mengganti instrumen kuantitatif tanpa persetujuan penelitian.
- Jangan mengumpulkan nama lengkap, email, atau data pribadi siswa di dalam game tanpa keperluan dan izin.
- Jika metadata aktivitas dibutuhkan untuk laporan penelitian, rancangkan skema pseudonim dan persetujuan terlebih dahulu.

## H. Desain UI/UX dengan React Roblox (revisi)

**Prioritas layar**: sambutan, tutorial kontrol PC/HP, peta zona, panel informasi, tujuan observasi, notebook/checklist, bantuan, pengaturan aksesibilitas, dan ringkasan selesai.

**Arsitektur state UI yang ditetapkan**:

```text
Roblox world event (objek diamati / zona berubah)
    → Client controller (TypeScript) + validasi server jika perlu
    → Charm signal/computed (lintas komponen)
    → @rbxts/react-charm (adapter React)
    → Custom React component (TSX) + Ripple (motion)
    → Roblox GUI Instances (PlayerGui)
```

Untuk state yang hanya dipakai satu komponen tetap gunakan React hooks; jangan memaksa setiap tombol mengakses global Charm.

Batasan penting: **React Roblox bukan React DOM**. Komponen perlu memakai properti dan event GUI Roblox (`UDim2`, `AnchorPoint`, `Activated`, dan sebagainya). Jangan menyarankan `div`, CSS stylesheet, `window`, `document`, `localStorage`, atau Next.js untuk UI yang dijalankan di Roblox.

**Desain lintas perangkat**: simpan tema/tokens terpusat di CRUST Design System, gunakan layout responsif ukuran layar, teks terbaca, tombol sentuh cukup luas, panel tidak menutup joystick default, dan input mouse/touch memiliki perilaku yang setara. UI React harus ringan dan tidak mengubah Charm state terlalu sering dari event per-frame.

**Kebijakan pengujian UI**: setiap primitive dan screen penting memiliki cerita/varian di UI Labs sebelum integrasi, lalu tetap dilakukan Play Test desktop, touch emulator, dan **HP fisik**. Simulasi perangkat bukan pengganti perangkat nyata. Motion menggunakan Ripple dengan cleanup dan fallback reduced motion.

**Batas tooling UI**: UI Labs mempermudah preview komponen custom saat development; plugin tersebut **tidak perlu dijalankan oleh siswa** dan tidak menggantikan pengujian end-to-end.

**Pemisahan visual**: world 3D, pencahayaan, model batuan/gunung, dan objek fisik dikelola dalam dunia Roblox; React dipakai terutama untuk lapisan antarmuka. Penggunaan komponen React untuk instance non-UI dimungkinkan pada beberapa sistem, namun tidak menjadi keharusan CRUST.

**Batas evaluasi**: game memberi latihan, investigasi, dan penguatan; tes penelitian dilakukan menggunakan instrumen tersendiri sebagaimana proposal.

## I. Konsep simulasi dan guardrail ilmiah

- **Model**: stratovolcano, shield, dan bila ditampilkan maar. Kaitkan bentuk ke sifat material dan mekanisme erupsi; bukan hanya bentuk siluet.
- **Penampang**: dapur magma/pipa/kawah sebagai skema 3D berlabel, *not to scale*, dengan penjelasan variasi sistem magma nyata.
- **Lahar**: representasikan pengaruh gravitasi, lembah/sungai, dan arah aliran; hindari animasi yang bergerak sembarang sepanjang tanah tinggi.
- **Tremor & suhu**: animasi/sound sebagai ilustrasi, bukan hubungan empiris universal jarak–intensitas atau prediksi letusan.
- **KRB, evakuasi, gas, abu**: gunakan skenario fiktif berlabel atau data yang telah disetujui ahli materi; keputusan aman/tidak aman tidak ditentukan semata oleh bentuk lereng/radius.
- **Ring of Fire**: tunjukkan proses batas lempeng dan pengecualian gunung api hotspot.
- **Analogi**: kemiripan hanya mencakup parameter yang dinyatakan, misalnya pola sungai dan letak fasilitas; dua gunung nyata tidak boleh diasumsikan identik.

## J. Metodologi pengujian produk

### J1. QA engineering
- Semua pintu masuk zona dan trigger objek berfungsi baik.
- UI touch dan mouse/keyboard dapat menyelesaikan seluruh tugas.
- Custom React UI memiliki story UI Labs untuk state utama (default, disabled, loading, teks panjang, viewport sempit).
- Charm tidak membocorkan state observasi antar-siswa; derived signals dan cleanup subscription berjalan benar.
- Animasi Ripple tidak menghambat interaksi, tidak menghasilkan update render tak perlu, dan memiliki reduced-motion fallback.
- Multi-klien: satu pemain tidak mengubah state materi/checklist pribadi pemain lain.
- Reload/rejoin memulihkan atau mengulang sesi secara eksplisit; tidak membuat siswa tersesat.
- Koneksi lambat dan pemutusan jaringan diperlakukan dengan pesan bantuan sederhana.
- Aset pihak ketiga diperiksa lisensi dan skrip tersembunyinya.
- Profiling dilaksanakan pada HP asli; uji FPS, memori, loading, keterbacaan, dan kendala perangkat siswa.
- Target kinerja awal (usulan, harus diuji): sekitar ≥25–30 FPS di perangkat target selama aktivitas biasa; waktu muat dan stabilitas ditentukan oleh hasil uji pilot, bukan mengandalkan angka spesifikasi RAM 2 GB di proposal.

### J2. Validasi konten/media (sesuai proposal)
- Ahli materi: ketepatan vulkanisme, ketepatan istilah, kesesuaian CP/ATP, ketepatan penerapan delapan indikator dan tugas.
- Ahli media: konsistensi visual, navigasi, tutorial, stabilitas, kesesuaian cross-platform, interaksi VFT, kesan imersif.
- Hasil validator dicatat item per item; revisi dan pengujian ulang pada area yang berubah.

### J3. Implementasi penelitian (sesuai rancangan yang disetujui)
- Sasaran: kelas X5, 35 siswa dengan purposive sampling sesuai proposal.
- Modul ajar: 2 pertemuan × 3 JP (masing-masing 135 menit), sesi eksplorasi ±70 menit pada pertemuan pertama, analisis/presentasi pada pertemuan kedua.
- Pretest sebelum eksplorasi dan posttest setelah rangkaian pembelajaran; kedua instrumen berupa tautan form online di LKPD digital.
- Kisi-kisi saat ini terdiri dari 16 nomor, dua nomor per indikator; draf butir final dan rubrik penskoran belum disediakan di dokumen yang dikaji.
- Analisis n-gain + data validasi/kepraktisan mengikuti metode proposal. Bila skor maksimum sama dengan pretest, rumus g memiliki pembagi nol; tentukan aturan penanganan sebelum analisis.
- Satu kelompok pretest-posttest tanpa kontrol hanya memberikan bukti perubahan skor selama intervensi, bukan bukti kausal tunggal. Interpretasi dan klaim efektivitas harus proporsional.

### J4. Hal yang perlu dikonfirmasi pada dokumen penelitian
1. Sinkronisasi aktivitas CRUST dan indikator soal (lihat matriks di atas).
2. Finalisasi butir C4–C6, alternatif jawaban dan rubrik soal uraian; bedakan validitas instrumen tes dari validitas media.
3. Pastikan kesetaraan cakupan pretest/posttest dan identitas anonim/kode pencocokan yang aman.
4. Pertimbangkan aturan batas N-gain yang tidak tumpang tindih serta celah 51–55% pada klasifikasi efektivitas.
5. Lampiran memiliki dua dokumen sama-sama berlabel **Lampiran 9**; perlu pembenahan administrasi saat penyusunan skripsi final.
6. Prosedur menyebut respon guru tetapi lampiran yang ditemukan berisi instrumen respon siswa; pastikan instrumen guru disiapkan.
7. Pastikan ketetapan subjek (kelas X5, siswa yang sedang/sudah menempuh topik) sesuai jadwal lapangan.
8. Cek persyaratan institusional terkait izin sekolah, pemakaian akun/platform Roblox, dan pengumpulan data siswa.

## K. Roadmap prioritas berbasis dependensi

| Fase | Deliverable | Gerbang penyelesaian |
|---|---|---|
| 0: Pembekuan requirement | matriks proposal→fitur→indikator→soal, daftar konten valid, spesifikasi perangkat | Semua 8 indikator mempunyai kegiatan dan bukti belajar |
| 1: Prototype vertical slice | 1 zona contoh, kontrol avatar, custom panel React, state Charm, animasi Ripple, satu story UI Labs, satu tugas | Satu kegiatan selesai end-to-end di HP asli; story dapat dipreview |
| 2: Kerangka platform | hub, onboarding, navigasi, checkpoint, komponen reusable, token CRUST, modul Charm | Tidak ada dead-end; state per-siswa stabil; komponen utama punya UI Labs stories |
| 3: Pengembangan konten | lab + agro + pendakian + puncak, model inti dan ilustrasi | Seluruh tujuan pembelajaran tercakup |
| 4: Verifikasi pedagogis | LKPD, latihan delapan indikator, sumber fakta, alignment soal | Review awal konten guru/ahli dan perbaikan |
| 5: QA | tes desktop/mobile/multiplayer/jaringan/aksesibilitas | Semua bug yang menghentikan pembelajaran tertutup |
| 6: Validasi dan revisi | penilaian ahli materi/media dan perbaikan | Produk memenuhi persyaratan revisi validator |
| 7: Implementasi | sesi kelas, respon pengguna, pretest-posttest | Data lengkap dan dokumentasi pelaksanaan |
| 8: Analisis akhir | skor, n-gain, analisis deskriptif, keterbatasan | Laporan sesuai bukti, tidak mengklaim berlebihan |

Urutan dependensi yang direkomendasikan: **matriks indikator → prototype satu aktivitas lengkap → kerangka VFT → zona 3D → materi & pengukuran → optimasi → validasi → uji kelas**.

## L. Backlog konkret untuk tiket coding/3D

- **SYS-01**: Avatar spawn di hub dengan orientasi dan peta lokasi.
- **STACK-01**: Audit `package.json`, lockfile, `tsconfig.json`, folder `src`, build scripts dan konfigurasi sinkronisasi tanpa mengubah kode.
- **STACK-02**: Tetapkan konvensi TypeScript (`shared/client/server`) sesuai struktur existing; jangan rewrite.
- **STACK-03**: Audit paket React (`@rbxts/react`, `@rbxts/react-roblox`), root, JSX settings dan versi; implementasikan custom UI vertical slice tanpa mengganti komponen existing secara membabi buta.
- **STACK-05**: Audit/install **Charm** dan adapter React–Charm yang kompatibel; definisikan batas local state, UI/global state, server state, dan (opsional) Charm Sync.
- **STACK-06**: Audit/install **Ripple** dan adapter React–Ripple yang kompatibel; buat standar preset motion dan cleanup.
- **UI-01**: Definisikan token **CRUST Design System** dan primitive custom (Button, Text, Panel, Icon); jangan instal UI kit tambahan.
- **UI-02**: Integrasikan **UI Labs** plugin serta story utility (bila perlu), lalu buat stories Button, InfoPanel, dan Notebook dengan beragam states.
- **UI-03**: Uji motion Ripple, reduced motion, long text, responsif touch/PC, serta UI accessibility di Studio dan HP fisik.
- **STACK-04**: Uji `rbxtsc` build, sync hasil compiler ke Roblox Studio, dan Play Test pada device uji sebelum menambah fitur.
- **SYS-02**: Tutorial dinamis berdasarkan input keyboard/touch.
- **SYS-03**: Informasi zona, checkpoint, dan indikator progres pribadi.
- **SYS-04**: Informasi objek interaktif dan penayangan panel konten terstruktur.
- **SYS-05**: Audio toggle, grafis ringan dan tombol bantuan.
- **LAB-01**: Model/peta persebaran Ring of Fire dan lapisan batas lempeng.
- **LAB-02**: Meja perbandingan tipe gunung & hubungan sifat erupsi.
- **LAB-03**: Peta kasus untuk spatial analogy (transfer aturan evakuasi).
- **AGR-01**: Model endapan, mata air panas dan zona vegetasi/perkebunan.
- **AGR-02**: Overlay KRB ilustratif, lembah dan klasifikasi wilayah.
- **AGR-03**: Asosiasi abu/endapan dengan variasi pemanfaatan lahan.
- **ASC-01**: Jalur pendakian dengan pengamatan elevasi, vegetasi, suhu.
- **ASC-02**: Peta jalur hulu–hilir dan tugas penentuan urutan aliran lahar.
- **ASC-03**: Simulasi tanda aktivitas dengan catatan keterbatasan ilmiah.
- **SUM-01**: Model kawah, kaldera dan vista pembanding shield/strato.
- **SUM-02**: Penampang gunung internal yang bisa diputar dan dieksplorasi.
- **SUM-03**: Overlay wilayah cakupan bahaya dan objek permukiman.
- **EDU-01**: Jurnal pengamatan dan instruksi LKPD per zona.
- **EDU-02**: Ringkasan delapan kompetensi, bukan leaderboard nilai akademik.
- **QA-01**: Simulasi multi-klien untuk semua trigger.
- **QA-02**: Pengujian HP fisik kelas menengah/bawah dan PC.
- **QA-03**: Pemeriksaan konten oleh guru/ahli materi sebelum validasi formal.
- **DOC-01**: Panduan guru/siswa, inventaris aset/sumber, laporan pengujian.

**Definition of done tiap tiket**: `rbxtsc` berhasil build (tanpa mengubah konfigurasi paksa), sesuai lint/typecheck yang berlaku, dapat diuji di Roblox Studio, tidak menimbulkan error runtime, memenuhi aktivitas yang tertulis, punya bukti tangkapan layar/rekaman, diuji UI React pada mobile (jika menyentuh UI), dan mempunyai catatan dampak ke delapan indikator bila relevan. **Untuk tiket UI:** komponen custom mempunyai story UI Labs yang bisa dibuka; perubahannya tidak membuat Charm subscription leak, animasi Ripple menggantung, atau layout rusak pada viewport kecil.

## M. Risiko dan mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Peta terlalu berat di HP | siswa gagal masuk/framerate buruk | prototipe low-end sejak awal, optimasi aset, streaming, uji perangkat fisik |
| Aktivitas hanya melihat/membaca | kontribusi ke spatial thinking sulit dijelaskan | investigasi dan produk observasi per indikator |
| Tugas tidak cocok dengan pre/post | peningkatan skor sukar diinterpretasi | matriks traceability sebelum pengembangan |
| Simulasi geologi tidak akurat | miskonsepsi dan penolakan ahli materi | konsultasi ahli sejak graybox, label model sederhana |
| Multiplayer membuat tugas saling terganggu | uji kelas kacau | state siswa per client/session, test multi-klien |
| Akun atau jaringan Roblox bermasalah | waktu 70 menit hilang | pilot sekolah, perangkat cadangan, strategi akses dan orientasi |
| Scope creep karena AI coding | tenggat meleset, bug bertambah | P0→P1→P2, kunci kebutuhan, review hasil tiap tiket |
| Data siswa disimpan tidak perlu | privasi/kepatuhan terganggu | data minimum, form sekolah berizin, kode responden |
| Causal overclaim dari pre/post tunggal | interpretasi penelitian lemah | laporan perubahan skor dan keterbatasan desain |

## N. Instruksi ringkas untuk AI coding agent (OpenCode/Orca) — versi TypeScript/React

> Anda mengembangkan CRUST, media Virtual Field Trip dalam Roblox Studio. **Bahasa sumber utama adalah TypeScript (`roblox-ts`) dan framework UI adalah React untuk Roblox (TSX)**, bukan script Luau manual atau React web/HTML. roblox-ts menghasilkan Luau di tahap build; jangan mengedit file generated sebagai source of truth. **State global menggunakan Charm; animasi UI memakai Ripple; komponen dan design system UI dibangun sendiri; UI Labs digunakan sebagai dev-only story preview/test.** Untuk state lokal komponen, React hooks diperbolehkan. Jangan memperkenalkan Redux/Reflex/Zustand, UI kit siap pakai, Framer Motion/Tailwind web, atau library motion kedua tanpa persetujuan. **Jangan mengasumsikan paket telah terinstal atau versinya kompatibel** sebelum membaca `package.json`, lockfile, `tsconfig.json` dan setup UI Labs. Jangan mengasumsikan framework gameplay, Rojo, atau package manager. Produk **bukan game kompetitif**: fokus observasi dan penalaran keruangan vulkanisme kelas X. Proposal menetapkan empat zona, delapan indikator, pretest/posttest di luar game, serta target HP dan PC. Jangan menambah leaderboard, backend eksternal, ekonomi, atau PvP tanpa persetujuan. Sebelum mengubah kode, sebutkan indikator, zona, komponen/Charm signals/Ripple animations yang terdampak dan acceptance criteria. Ubah sesedikit mungkin; ikuti struktur repo existing. Pisahkan data konten TypeScript dari React, server logic, dan world Roblox. Jangan mengubah fakta vulkanisme tanpa validasi. Untuk UI, tambahkan/perbarui stories UI Labs, tes keyboard/touch dan reduced motion; lalu periksa build dan Play Test HP/multiplayer.

Untuk mengurangi pembacaan berulang oleh agent, pertahankan **README.md** (build, sync, Play Test), **PROJECT_CONTEXT.md** (keputusan stack dan arsitektur existing), **FEATURE_MATRIX.md** (kaitan indikator/soal/aktivitas), dan **TASKS.md** (pekerjaan kecil serta status). Minta agent membaca dokumen dan source terkait tiket saja, bukan membaca seluruh proyek setiap sesi; tetap izinkan penelusuran kode bila perlu untuk kebenaran.

**Protokol agent sebelum perubahan teknis**: (1) identifikasi file yang terlibat, (2) baca konfigurasi/build yang berlaku, (3) uraikan perubahan kecil dan konsekuensinya terhadap indikator/UX, (4) implementasikan TypeScript/TSX, (5) lakukan build/check dan Play Test bila tersedia, (6) ringkas file yang diubah, hasil tes, dan pekerjaan berikutnya.

## O. Keputusan yang perlu dibuat sebelum mulai full coding

1. Apakah sudah ada place/source Roblox Studio yang berfungsi atau baru gambar storyboard dan konsep?
1a. Di mana folder repository roblox-ts aktual, dan bolehkah dilakukan audit non-destruktif?
1b. Versi `@rbxts/react` + `@rbxts/react-roblox` apa yang sudah ada? Apakah paket cocok dengan versi roblox-ts?
1c. Apakah **Charm, React–Charm, Ripple, React–Ripple** sudah terpasang? Jika belum, identifikasi versi yang saling kompatibel.
1d. Apakah plugin **UI Labs** sudah terpasang di Roblox Studio dan apakah stories dari roblox-ts sudah ditemukan dengan benar? Perlukah `@rbxts/ui-labs`?
1e. Apakah menggunakan Rojo? Apa package manager, build script, serta framework tambahan yang sudah terpasang?
2. Apakah titik start final benar di laboratorium, mengikuti storyboard, dan apakah lab dikunjungi ulang untuk sintesis?
3. Apakah semua aktivitas akan tersedia via smartphone tanpa gestur rumit?
4. Bagaimana aktivitas delapan indikator dikaitkan dengan LKPD dan 16 soal tes?
5. Mana data/topografi/kasus gunung api yang akan digunakan dan siapa validator kontennya?
6. Apakah penelitian memakai akun Roblox siswa sendiri atau akun terkelola sesuai kebijakan sekolah?
7. Bagaimana akses/alat cadangan bila jaringan atau HP gagal saat uji kelas?
8. Fitur apa yang disepakati **tidak** dibangun sebelum uji coba?

## P. Riwayat perubahan blueprint

### v2 → v3 (18 Oktober 2026)

1. **Charm ditetapkan** sebagai state management utama; React local hooks tetap dipakai untuk state komponen sementara; server memegang state otoritatif.
2. **Ripple ditetapkan** sebagai motion library utama pada UI React, dengan preset, cleanup, performance budget, dan reduced motion.
3. **Custom UI template + CRUST Design System ditetapkan**; library komponen/UI kit pihak ketiga tidak dijadikan dependency standar.
4. **UI Labs ditambahkan** untuk preview dan story testing komponen secara terisolasi; tidak menjadi fitur runtime yang diakses siswa.
5. **Struktur source usulan, backlog, definition of done, QA, dan panduan OpenCode + Orca** diperbarui sesuai keputusan terbaru.
6. **Persyaratan pedagogis dan desain penelitian tetap** seperti v2; tidak mengubah isi proposal yang disetujui.
7. Semua pilihan stack adalah **keputusan desain yang belum diverifikasi penerapannya di repository**.

### v1 → v2

1. **Bahasa source** diperjelas menjadi TypeScript/roblox-ts, tidak menempatkan Luau sebagai bahasa yang ditulis pengembang; Luau merupakan output compiler.
2. **UI** diperjelas menjadi React untuk Roblox (TSX), bukan struktur `StarterGui` berbasis contoh script manual.
3. **Arsitektur** memakai pemisahan `src/client`, `src/server`, `src/shared`, dengan folder React UI pada client sebagai usulan yang harus dibandingkan dengan repository existing.
4. **Build pipeline** ditambahkan (TypeScript/TSX → roblox-ts → output Luau → sinkronisasi → Studio) tanpa mengasumsikan Rojo sudah dipakai.
5. **Backlog, definition of done, dan instruksi AI coding agent** diperbarui untuk typecheck/build roblox-ts dan audit struktur/dependensi sebenarnya.
6. **Ruang lingkup pedagogis** (empat zona, delapan indikator, validasi, LKPD, dan pengujian) tetap mengikuti proposal; tidak berubah oleh keputusan teknologi.

### Rujukan teknis untuk diverifikasi terhadap kode nyata

- Dokumentasi resmi roblox-ts: https://roblox-ts.com/docs/
- Dokumentasi sinkronisasi Rojo (opsi toolchain, bukan asumsi telah dipakai): https://roblox-ts.com/docs/guides/syncing-with-rojo/
- Repositori paket React Roblox (perlu konfirmasi paket terpasang): https://github.com/littensy/rbxts-react
- Charm dan integrasi React: https://github.com/littensy/charm
- Ripple dan adapter React: https://github.com/littensy/ripple
- UI Labs (Studio plugin): https://github.com/PepeElToro41/ui-labs
- UI Labs React/roblox-ts stories: https://ui-labs.luau.page/docs/stories/advanced/react
- UI Labs TypeScript utilities (opsional): https://github.com/PepeElToro41/ui-labs-utils

## Q. Catatan sumber

Rujukan internal yang digunakan: Bab I bagian tujuan, spesifikasi produk, konten zona, delapan indikator dan keterbatasan; Bab III bagian desain ADDIE, subjek, pengumpulan data dan analisis; Lampiran 1 (storyboard), Lampiran 5 (wawancara guru), Lampiran 6–7 (validasi), Lampiran 8 (modul ajar), Lampiran 9 ganda (kisi-kisi pretest/posttest dan respons siswa). Saran implementasi yang belum tercantum di proposal dicatat secara eksplisit di dokumen ini.
