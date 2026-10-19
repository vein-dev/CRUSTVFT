# Plan: Migrasi CRUSTVFT ke Stack Baru

## Context

Pengguna menetapkan `TECHSTACK.md` sebagai sumber kebenaran dan mengonfirmasi: pertahankan Rojo, gunakan npm, pasang dependency/library yang diperlukan oleh stack, dan hapus StyLua serta Selene. Stack target: TypeScript + roblox-ts, React for Roblox, Charm + adapter, Ripple + adapter, custom CRUST UI Components, CRUST Design System, dan UI Labs.

Repository saat ini memakai Rojo 7.7.1 lewat Rokit, StyLua 2.5.2, Selene 0.32.0; belum ada `package.json` atau konfigurasi TypeScript. Direktori `src/client`, `src/server`, `src/shared` ada namun kosong. README mendokumentasikan workflow Rojo lama. UI Labs terdiri dari plugin Studio (instal terpisah) dan paket utilitas npm. `TECHSTACK.md` menyatakan `@rbxts/charm-sync` opsional, jadi tidak perlu dipasang tanpa kebutuhan sinkronisasi lintas server/client yang jelas.

## Approach

Migrasikan setup kode ke TypeScript/roblox-ts dan npm; gunakan Rojo untuk build serta live sync, dengan Rokit dipertahankan hanya untuk memasang versi Rojo yang dipatok. Tambahkan konfigurasi compiler dan dependency langsung untuk stack React/Charm/Ripple beserta adapter dan UI Labs utilities, memilih versi stabil yang saling kompatibel saat implementasi dan merekamnya di `package-lock.json`. Hapus StyLua/Selene dan konfigurasinya. Pertahankan layout source client/server/shared dan atur generated Luau ke `out/` sebagai input Rojo. Jangan menambahkan Charm Sync opsional atau membuat asumsi desain/tokens UI yang belum diberikan.

## Files to modify

- `package.json`, `package-lock.json` — npm scripts dan runtime/dev dependencies yang diperlukan.
- `tsconfig.json` dan konfigurasi roblox-ts bila diperlukan — compile target dan source/output directories.
- `default.project.json` — peta generated `out/` ke service Roblox.
- `rokit.toml` — pertahankan Rojo, buang entri StyLua dan Selene.
- `selene.toml`, `stylua.toml` — hapus konfigurasi tooling yang dihentikan.
- `README.md` — dokumentasikan workflow npm + roblox-ts + Rojo dan UI Labs.
- `src/client`, `src/server`, `src/shared` — pertahankan struktur source; tambahkan hanya entrypoint/minimal starter bila dibutuhkan untuk validasi compile/build.

## Reuse

- `TECHSTACK.md` sebagai acuan stack, larangan framework alternatif, dan batas dependency opsional.
- Layout source `src/client`, `src/server`, `src/shared` yang sudah ada.
- `default.project.json` sebagai basis mapping DataModel; adaptasi agar menunjuk output roblox-ts.
- `rokit.toml` dipertahankan hanya untuk pin Rojo; StyLua/Selene config tidak dibutuhkan lagi.
- roblox-ts setup docs: compile `.ts` in `src` to Luau in `out`, then Rojo builds/syncs that output.

## Steps

- [x] Konfirmasi Rojo tetap, npm sebagai package manager, instalasi dependency stack, dan penghapusan Selene/StyLua.
- [x] Tambahkan package manifest, lockfile, roblox-ts/TypeScript config, dan scripts npm.
- [x] Pasang dependency React for Roblox, Charm/React-Charm, Ripple/React-Ripple, dan UI Labs utilities dengan versi kompatibel.
- [x] Konfigurasikan alur `src` → roblox-ts → `out` → Rojo; pertahankan Rojo melalui Rokit.
- [x] Hapus konfigurasi lama Selene/StyLua dan perbarui README; jelaskan bahwa plugin UI Labs perlu diaktifkan/diinstal di Roblox Studio.
- [x] Verifikasi install, compile, typecheck, dan Rojo build.

## Verification

Terverifikasi: `npm install`, `npm run build`, `npm run typecheck`, dan `npm run rojo:build` sukses; `npm ls --depth=0` bersih dan `npm audit` melaporkan 0 vulnerabilities setelah override chokidar versi aman (roblox-ts 3.0.0 mendeklarasikan chokidar 3.6.0 yang menarik braces vulnerable). Rojo build mengonsumsi `out/` dan memasukkan generated client/server/shared serta runtime/dependencies. Selene/Selene config dan StyLua/config dihapus. UI Labs Studio plugin tetap perlu diaktifkan/diinstal manual dari Creator Store; Studio tidak diperiksa lewat sesi ini.
