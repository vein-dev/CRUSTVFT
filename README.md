# CRUSTVFT

Project Roblox berbasis **TypeScript + roblox-ts**, dengan **Rojo** untuk build dan live sync ke Roblox Studio. [`docs/TECHSTACK.md`](docs/TECHSTACK.md) adalah referensi stack yang dipilih untuk project ini.

## Tech stack

- Roblox Studio / Roblox
- TypeScript dikompilasi menjadi Luau oleh roblox-ts
- React for Roblox (`@rbxts/react`, `@rbxts/react-roblox`)
- Charm + React-Charm, Ripple + React-Ripple
- Custom CRUST UI Components dan CRUST Design System
- UI Labs untuk preview dan pengembangan UI
- npm untuk dependencies/scripts; Rokit hanya mengelola versi Rojo

## Prasyarat

- Node.js 18 atau lebih baru dan npm
- Roblox Studio
- Git
- Rokit, untuk menginstal versi Rojo yang dipatok dalam `rokit.toml`
- Plugin Rojo untuk Roblox Studio

## Setup pertama

Dari direktori project, install tool dan dependency:

```powershell
rokit install
npm install
rojo plugin install
```

Kompilasi TypeScript ke Luau:

```powershell
npm run build
```

Build place file:

```powershell
npm run rojo:build
```

Buka `build/CRUSTVFT.rbxlx` di Roblox Studio. Untuk live sync, mulai server Rojo:

```powershell
npm run rojo:serve
```

Di Studio, buka plugin Rojo dan hubungkan ke server (biasanya `localhost:34872`). Saat mengembangkan, gunakan `npm run watch` agar roblox-ts mengompilasi ulang perubahan secara otomatis, dan jalankan Rojo serve di terminal terpisah.

> Jangan menghubungkan Rojo ke place yang sudah ada sebelum membuat backup dan memeriksa isinya. Rojo adalah sumber kebenaran untuk service yang dipetakan di `default.project.json`.

## UI Labs

Paket utilitas `@rbxts/ui-labs` termasuk dalam npm dependencies. UI Labs juga memerlukan plugin Roblox Studio, yang perlu dipasang/diaktifkan terpisah dari [Roblox Creator Store](https://create.roblox.com/store/asset/14293316215/UI-Labs). Ikuti dokumentasi [UI Labs](https://ui-labs.luau.page/docs/installation) untuk setup stories dan integrasinya.

## Struktur project

```text
src/
  client/  -> StarterPlayerScripts/Client (via out/client)
  server/  -> ServerScriptService/Server (via out/server)
  shared/  -> ReplicatedStorage/Shared (via out/shared)
out/       -> Luau hasil kompilasi roblox-ts (generated; jangan edit langsung)
include/   -> runtime modules yang dihasilkan roblox-ts
```

`src/shared` dikirim ke client, jadi jangan menaruh rahasia atau logika yang harus server-authoritative di sana. Keputusan gameplay, validasi, dan permissions tetap harus dijalankan di server.

## Scripts

```powershell
npm run build       # Compile TypeScript menjadi Luau
npm run watch       # Compile ulang saat source berubah
npm run typecheck   # Typecheck TypeScript
npm run rojo:build  # Build build/CRUSTVFT.rbxlx
npm run rojo:serve  # Live sync dengan Roblox Studio
```

Dependencies versi eksak dicatat di `package.json` dan `package-lock.json`. Charm Sync tidak dipasang karena bersifat opsional dan belum dibutuhkan.
