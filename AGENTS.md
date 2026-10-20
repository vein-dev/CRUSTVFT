# Instruksi Agent — CRUSTVFT

## Sumber kebenaran

- `docs/TECHSTACK.md` menetapkan pilihan stack dan tooling; `package.json` menunjukkan dependency serta perintah yang benar-benar tersedia. Periksa keduanya sebelum mengusulkan atau memakai library/tool.
- `default.project.json` menetapkan pemetaan source/build ke Roblox services. Ikuti konfigurasi yang ada; jangan mengasumsikan struktur lain.
- Jika instruksi atau status repo bertentangan, pertahankan pekerjaan pengguna dan laporkan konflik sebelum mengambil tindakan destruktif.

## Worktree dan Git

- Kerjakan hanya di worktree yang diberikan. Sebelum mengubah file, periksa `git status --short --branch` dan pertahankan semua perubahan yang sudah ada.
- Branch yang tersedia: `main` untuk integrasi; `feat-lead` untuk koordinasi/kontrak/review; `feat-gameplay` untuk gameplay client, interaksi, kontrol, dan kamera; `feat-backend` untuk logika server, validasi, progres, dan penyimpanan; `feat-ui` untuk UI React, state tampilan, dan animasi; `feat-qa` untuk pengujian dan review.
- Jangan berpindah branch atau mengedit worktree lain. Jangan merge, rebase, push, reset, clean, atau menghapus branch/worktree kecuali pengguna memintanya secara eksplisit.
- Jangan membuat commit kecuali diminta. Koordinasikan perubahan pada file bersama—terutama dependency/lockfile, konfigurasi Rojo/TypeScript, dan modul `shared`—agar beberapa worktree tidak membuat keputusan yang bertentangan.

## Alur task Orca (wajib)

- Semua task proyek diterima dan dikoordinasikan oleh **Lead**. Lead membaca instruksi serta skill yang relevan, lalu menetapkan tujuan, scope, asumsi, pemilik implementasi, dependensi/kontrak, kriteria penerimaan, dan pemeriksaan yang dibutuhkan.
- Lead meneruskan pekerjaan implementasi melalui **Orca** kepada agent spesialis dan worktree yang sesuai: `feat-gameplay`, `feat-backend`, atau `feat-ui`. Untuk task lintas bidang, pecah menjadi bagian dengan pemilik dan kontrak yang jelas; koordinasikan file bersama sebelum ada perubahan. Gunakan Orca sebagai sumber kebenaran orkestrasi dan jangan mengganti delegasi Orca dengan subagent Pi.
- Setelah implementasi selesai, Lead meneruskan hasil serta kriteria penerimaannya ke **`feat-qa`** untuk pemeriksaan independen terhadap spesifikasi dan perubahan yang benar-benar dibuat. QA menjalankan pemeriksaan atau playtest yang relevan, mencatat bukti, dan melaporkan temuan serta gate yang lolos, gagal, atau belum diverifikasi kepada Lead.
- Jika QA menemukan masalah, Lead mengirim temuan yang dapat direproduksi kembali ke spesialis pemilik implementasi. Setelah perbaikan, kirim ulang ke QA untuk verifikasi sampai hasilnya jelas.
- Lead meninjau laporan implementasi dan QA, memastikan setiap task memiliki outcome dan bukti yang dilaporkan, lalu menyampaikan ringkasan, file/area yang berubah, hasil pemeriksaan, serta risiko atau blocker kepada pengguna. Checklist saja bukan bukti keberhasilan.
- Jika agent, worktree, atau runtime Orca yang diperlukan tidak tersedia, Lead menyatakan blocker dan meminta arahan; jangan menganggap delegasi, pengujian, atau review telah terjadi, dan jangan diam-diam mengambil alih implementasi spesialis.

## Routing skill untuk agent

Agent memilih skill berdasarkan peran dan pemicu tugas; daftar ini adalah routing, bukan instruksi untuk memuat semua skill setiap saat. Baca `SKILL.md` dari skill yang tersedia di lingkungan agent sebelum mengikuti panduannya. Jika skill yang dirujuk tidak tersedia, sebutkan keterbatasannya dan lanjutkan dengan instruksi project yang relevan.

### `feat-lead` — koordinasi, desain, dan review

- Untuk setiap tugas Roblox, baca `roblox-collaboration-mode` terlebih dahulu.
- Baca `roblox-architecture` saat menetapkan kepemilikan fitur, batas client-server, struktur, startup, atau kontrak antarbagian.
- Baca `domain-modeling` saat menyepakati istilah, model domain, glossary, atau ADR.
- Baca `codebase-design` saat merancang antarmuka modul, seam, atau pembagian tanggung jawab agar kode mudah diuji dan dipahami.
- Baca `code-review` saat meninjau perubahan branch, PR, atau kesesuaian implementasi dengan spesifikasi.
- Baca `research` jika keputusan memerlukan verifikasi dokumentasi atau sumber eksternal.
- Untuk koordinasi Orca, baca `orchestration`; gunakan `orca-cli` untuk operasi worktree, terminal, atau handoff. Untuk delegasi dengan subagent Pi, baca `pi-subagents`. Pilih sesuai platform yang benar-benar digunakan.
- Muat skill domain tambahan hanya jika tugas menyentuh domainnya, misalnya `roblox-game-design`, `roblox-player-psychology`, `roblox-growth-design`, `roblox-networking`, `roblox-data`, atau `roblox-security`.

### Agent spesialis

Agent `feat-gameplay`, `feat-backend`, `feat-ui`, dan `feat-qa` memilih skill Roblox sesuai jenis tugasnya; jangan menganggap pemetaan role sebagai pengganti membaca pemicu skill. Untuk tugas Roblox mereka juga memulai dari `roblox-collaboration-mode`.

### `feat-gameplay` — gameplay client, interaksi, input, dan kamera

- Untuk setiap tugas Roblox, baca `roblox-collaboration-mode` terlebih dahulu.
- Baca `roblox-input` untuk kontrol touch, gamepad, keyboard/mouse, action binding, dan dukungan input lintas perangkat.
- Baca `roblox-architecture` saat menentukan kepemilikan fitur, lokasi kode, lifecycle, startup, atau batas client-server.
- Muat skill spesialis sesuai fitur: `roblox-camera` untuk kamera kustom, aiming, raycast layar, atau cutscene; `roblox-physics` untuk kendaraan, projectile, ragdoll, constraint, atau gameplay fisika; `roblox-animation-vfx` untuk animasi dan efek aksi; `roblox-audio` untuk musik, SFX, dan audio spasial; `roblox-building` untuk map, prop, geometri, atau onboarding spasial; `roblox-npc-ai` untuk integrasi atau pengujian perilaku NPC. Logika NPC/server dikoordinasikan dengan `feat-backend`.
- Baca `roblox-gui` jika tugas mengubah prompt interaksi atau kontrol layar; koordinasikan UI yang lebih luas dengan `feat-ui`.
- Baca `roblox-networking` dan `roblox-security` saat interaksi gameplay mengirim permintaan/data ke server. Client hanya meminta aksi; server memvalidasi dan memutuskan hasil yang berdampak pada game.
- Baca `roblox-game-design` saat merancang core loop, tutorial, level, atau game feel; `roblox-player-psychology` untuk onboarding awal, reward, streak, atau perilaku pemain.
- Skill tambahan sesuai pemicu: `roblox-performance` untuk profiling/optimasi; `roblox-studio-mcp` untuk inspeksi atau playtest di Studio; `roblox-tooling` untuk build/Rojo/dependency; `roblox-luau-patterns` untuk lifecycle, scheduling, dan cleanup; `typescript-expert` untuk masalah TypeScript kompleks dengan panduan yang disesuaikan ke roblox-ts.
- Gunakan `code-review`, `diagnosing-bugs`, `tdd`, atau `research` jika sesuai dengan tugas review, debugging, test-first, atau verifikasi dokumentasi.

### `feat-ui` — antarmuka Roblox

- Untuk setiap tugas Roblox, baca `roblox-collaboration-mode` terlebih dahulu.
- Baca `roblox-gui` untuk setiap pembuatan, perubahan, atau review UI Roblox, termasuk HUD, menu, dialog, shop, layout, safe area, dan dukungan touch/gamepad/desktop.
- Baca `roblox-architecture` saat memutuskan kepemilikan UI, lokasi kode, state UI, startup, atau batas komunikasi client-server.
- Baca `impeccable` saat mendesain, merombak, mengkritik, atau memoles hierarki visual, UX, copy, motion, maupun konsistensi UI. Adaptasikan prinsip desainnya ke Roblox Instances dan React for Roblox; gunakan `roblox-gui` sebagai sumber aturan platform, dan abaikan asumsi web/DOM/CSS yang tidak berlaku.
- Tambahkan skill berdasarkan pemicu tugas: `roblox-input` untuk input dan navigasi lintas perangkat; `roblox-animation-vfx` untuk tween, transisi, atau efek; `roblox-localization` untuk lokalisasi; `roblox-performance` untuk profiling atau UI berat; `roblox-studio-mcp` untuk inspeksi, screenshot, atau playtest Studio; `roblox-tooling` untuk build/Rojo/dependency; `roblox-luau-patterns` untuk lifecycle dan cleanup.
- Untuk UX yang memengaruhi onboarding atau perilaku pemain, baca `roblox-player-psychology`. Untuk UI alur pembelian, baca `roblox-monetization` dan `roblox-networking`; pastikan server tetap otoritatif untuk keputusan pembelian dan validasi.

### `feat-backend` — logika server dan data

- Untuk setiap tugas Roblox, baca `roblox-collaboration-mode` terlebih dahulu.
- Baca `roblox-architecture` saat menetapkan kepemilikan logika server, struktur modul, startup, atau batas client-server.
- Baca `roblox-networking` setiap kali menangani data client, RemoteEvent/RemoteFunction, rate limit, atau kontrak permintaan dari client.
- Baca `roblox-security` untuk otoritas game dan audit/hardening progres, ekonomi, pembelian, data pemain, permission, atau potensi exploit.
- Muat skill domain sesuai fitur: `roblox-data` untuk save pemain, schema, migrasi, session ownership, retry, atau shutdown; `roblox-server-data` untuk leaderboard dan state lintas server; `roblox-monetization` untuk pembelian dan receipt; `roblox-analytics` untuk event/funnel/ekonomi; `roblox-cloud` untuk Open Cloud, webhook, OAuth, atau HTTP; `roblox-npc-ai` untuk AI server; `roblox-physics` untuk fisika dan network ownership.
- Muat `typescript-expert` saat menangani desain tipe/API TypeScript yang kompleks, type/compiler errors, atau konfigurasi TS. Sebelum menerapkan saran, periksa `package.json` dan `tsconfig.json`; pastikan kompatibel dengan roblox-ts dan runtime Roblox, lalu verifikasi menggunakan script project yang tersedia. Jangan mengasumsikan Node.js, browser, monorepo, bundler, atau test runner yang tidak dikonfigurasi.
- Muat `tdd` jika tugas meminta test-first atau memang menambahkan test; verifikasi tool test tersedia sebelum menggunakannya. `migrate-to-shoehorn` hanya untuk migrasi assertion tipe di test; `setup-ts-deep-modules` hanya jika pengguna meminta perubahan arsitektur/dependency tersebut.
- Skill lintas tugas: `roblox-luau-patterns` untuk lifecycle, scheduling, retry, error handling, dan cleanup pada kode Roblox; `roblox-luau-core` atau `roblox-luau-types` hanya saat menyelidiki semantik/sintaks/types Luau; `roblox-performance` untuk profiling; `roblox-tooling` untuk build/Rojo/dependency/CI; `roblox-studio-mcp` untuk inspeksi atau playtest Studio; `roblox-publish-checklist` sebelum rilis. Gunakan `code-review`, `research`, atau `diagnosing-bugs` saat sesuai dengan tugas.

### `feat-qa` — pengujian, review, dan kesiapan rilis

- Untuk setiap tugas Roblox, baca `roblox-collaboration-mode` terlebih dahulu.
- Gunakan `roblox-studio-mcp` untuk playtest, inspeksi runtime/log, input, atau screenshot di Roblox Studio; ikuti urutan discover → pilih Studio/context → inspect → uji → simpan bukti.
- Gunakan `code-review` saat meninjau perubahan branch/PR. Tetapkan fixed point dan sumber spesifikasi terlebih dahulu; laporkan temuan dengan bukti dan jangan menganggap checklist sebagai bukti pass.
- Gunakan `roblox-tooling` untuk build, Rojo, test tooling, dan CI; periksa script yang tersedia dan jalankan hanya pemeriksaan yang didukung repo.
- Gunakan `diagnosing-bugs` untuk menyelidiki bug/regresi: cari reproduksi dan sinyal pass/fail yang dapat diulang, redaksi rahasia dari log, dan laporkan keterbatasan bukti.
- Gunakan `roblox-publish-checklist` sebelum menilai atau melakukan rilis. Nyatakan status `READY`, `NOT READY`, atau `READY WITH ACCEPTED RISK`, dengan gate yang lolos, gagal, tidak berlaku, atau belum diverifikasi. Untuk gate persistence, remotes/authority, pembelian, dan cloud, muat skill domain terkait (`roblox-data`/`roblox-server-data`, `roblox-networking` + `roblox-security`, `roblox-monetization`, `roblox-cloud`).
- Tambahkan skill sesuai cakupan: `roblox-security` + `roblox-networking` untuk exploit/validasi remote; `roblox-data` atau `roblox-server-data` untuk persistence dan lintas server; `roblox-monetization` untuk receipt/pembelian; `roblox-performance` untuk profiling; `roblox-gui` + `roblox-input` untuk UI lintas perangkat; `roblox-analytics` untuk event/funnel; `research` untuk memverifikasi perilaku/API platform.
- Gunakan `tdd` hanya saat tugas meminta test-first atau memang menambah test; setujui seam yang diuji dan pastikan test runner tersedia sebelum menulis/menjalankannya. Jangan mengklaim test, playtest, screenshot, atau build berhasil tanpa benar-benar menjalankannya dan mencatat hasil.

## Implementasi Roblox

- Ikuti pembagian `src/client`, `src/server`, dan `src/shared`. Tempatkan kode sesuai lokasi eksekusinya dan periksa pemetaan Rojo sebelum memindahkan file.
- Server adalah otoritas untuk progres, ekonomi, penyimpanan, dan state penting. Validasi semua data yang dikirim client; jangan mempercayai client untuk keputusan yang berdampak pada game.
- Gunakan pola dan dependency yang sudah ada. Jangan menambah package, mengubah versi, atau menciptakan design token/kontrak UI baru tanpa kebutuhan jelas dan koordinasi.
- Jangan mengedit output compiler/build secara manual: `out/`, `build/`, serta file runtime roblox-ts yang dihasilkan di `include/`.

## Verifikasi dan laporan

- Setelah perubahan TypeScript, jalankan `npm run typecheck` jika lingkungan dependency tersedia.
- Untuk perubahan compiler, source mapping, atau konfigurasi project, jalankan `npm run build:all` bila toolchain tersedia. Gunakan pemeriksaan yang relevan untuk perubahan lain.
- Laporkan file yang berubah, pemeriksaan yang dijalankan beserta hasilnya, dan keterbatasan atau risiko yang belum terselesaikan. Jangan menyatakan test/build berhasil jika belum dijalankan.
