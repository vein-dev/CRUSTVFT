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

## Implementasi Roblox

- Ikuti pembagian `src/client`, `src/server`, dan `src/shared`. Tempatkan kode sesuai lokasi eksekusinya dan periksa pemetaan Rojo sebelum memindahkan file.
- Server adalah otoritas untuk progres, ekonomi, penyimpanan, dan state penting. Validasi semua data yang dikirim client; jangan mempercayai client untuk keputusan yang berdampak pada game.
- Gunakan pola dan dependency yang sudah ada. Jangan menambah package, mengubah versi, atau menciptakan design token/kontrak UI baru tanpa kebutuhan jelas dan koordinasi.
- Jangan mengedit output compiler/build secara manual: `out/`, `build/`, serta file runtime roblox-ts yang dihasilkan di `include/`.

## Verifikasi dan laporan

- Setelah perubahan TypeScript, jalankan `npm run typecheck` jika lingkungan dependency tersedia.
- Untuk perubahan compiler, source mapping, atau konfigurasi project, jalankan `npm run build:all` bila toolchain tersedia. Gunakan pemeriksaan yang relevan untuk perubahan lain.
- Laporkan file yang berubah, pemeriksaan yang dijalankan beserta hasilnya, dan keterbatasan atau risiko yang belum terselesaikan. Jangan menyatakan test/build berhasil jika belum dijalankan.
