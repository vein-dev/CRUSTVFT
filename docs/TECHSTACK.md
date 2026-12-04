# CRUST VFT — Tech Stack

> Referensi pilihan teknologi untuk coding agent **Pi**. Dokumen ini hanya menetapkan stack, **bukan** panduan setup, struktur folder, atau langkah instalasi.
>
> Revisi: 20 Oktober 2026

## Core Stack

| Lapisan | Teknologi | Peran |
|---|---|---|
| Game engine & runtime | **Roblox Studio / Roblox** | Pengembangan dan eksekusi pengalaman 3D |
| Bahasa sumber | **TypeScript (`.ts`, `.tsx`)** | Bahasa utama untuk kode proyek |
| Compiler | **roblox-ts** | Mengompilasi TypeScript menjadi Luau |
| UI framework | **React for Roblox** | Membangun UI sebagai Roblox GUI Instances |
| State management | **Charm** | State reaktif bersama |
| UI animation | **Ripple** | Animasi dan transisi UI |
| UI component library | **Custom CRUST UI Components** | Komponen UI yang dibuat sendiri |
| UI design foundation | **CRUST Design System** | Design tokens dan standar komponen |
| UI development & preview | **UI Labs** | Story, preview, dan pengujian komponen UI |

## Paket Ekosistem yang Direncanakan

| Kebutuhan | Paket / tool | Keterangan |
|---|---|---|
| React Roblox | `@rbxts/react`, `@rbxts/react-roblox` | Paket React dan renderer Roblox |
| Charm | `@rbxts/charm` | State management |
| Integrasi React–Charm | `@rbxts/react-charm` | Adapter; gunakan sesuai kompatibilitas versi |
| Ripple | `@rbxts/ripple` | Motion/UI animation |
| Integrasi React–Ripple | `@rbxts/react-ripple` | Adapter; gunakan sesuai kompatibilitas versi |
| Sinkronisasi state | `@rbxts/charm-sync` | **Opsional**; hanya jika dibutuhkan |
| UI Labs utilities | `@rbxts/ui-labs` | **Opsional**; plugin UI Labs adalah pilihan utamanya |
| Icon library | `@nrbx/lucide` | Koleksi ikon Lucide untuk React for Roblox |

> Nama paket di atas adalah pilihan/kandidat arsitektur, **bukan konfirmasi bahwa paket sudah terinstal**. Sesuaikan penggunaan dan versi dengan dependency aktual proyek.

## AI Development Tooling

| Kategori | Teknologi |
|---|---|
| Coding agent utama | **Pi** (bukan OpenCode) |
| AI model router | **OmniRouter** |
| Desktop workspace | **Orca Desktop** |

Tooling AI membantu proses pengembangan dan **bukan dependency runtime Roblox**.

## Aturan Stack untuk Coding Agent

1. Gunakan **TypeScript + roblox-ts** untuk kode sumber; jangan menjadikan Luau hasil kompilasi sebagai source utama.
2. Gunakan **React for Roblox**, bukan React DOM/web, untuk antarmuka game.
3. Gunakan **Charm** untuk state bersama dan **Ripple** untuk animasi UI.
4. Bangun UI dengan **komponen custom dan CRUST Design System**, bukan UI kit pihak ketiga.
5. Gunakan **UI Labs** untuk pengembangan/preview komponen UI.
6. Jangan mengganti stack, menambah framework alternatif, atau mengasumsikan dependency sudah terpasang tanpa verifikasi dan persetujuan.

**Di luar cakupan dokumen:** langkah instalasi, pilihan package manager, Rojo/sinkronisasi Studio, networking, persistence, struktur repository, workflow Git, gameplay architecture, dan tutorial setup.
