# Struktur source CRUSTVFT

Folder ini memisahkan kode berdasarkan runtime Roblox. Direktori fitur disiapkan sebagai ruang penempatan; buat modul saat fitur terkait benar-benar mulai diimplementasikan, bukan sekadar untuk mengisi template.

```text
src/
├── client/
│   ├── index.client.ts       # Bootstrap client; saat ini entrypoint React
│   ├── ui/components/        # Komponen UI yang dipakai lintas fitur
│   └── features/
│       ├── hud/              # Tampilan HUD
│       ├── controls/         # Input pemain
│       ├── camera/           # Perilaku kamera lokal
│       └── interaction/      # Interaksi pada sisi client
├── server/
│   ├── index.server.ts       # Bootstrap server
│   ├── networking/           # Setup/handler jaringan jika diperlukan
│   └── features/
│       ├── player-data/      # Pemuatan dan penyimpanan data pemain
│       ├── progression/      # Progres dan ekonomi
│       └── interaction/      # Validasi serta keputusan interaksi server
└── shared/
    ├── index.ts              # Entry point shared yang sudah ada
    ├── contracts/            # Bentuk data/pesan lintas client-server
    ├── config/               # Konfigurasi statis yang memang dibutuhkan bersama
    ├── types/                # Tipe domain lintas runtime
    └── utils/                 # Fungsi murni yang dipakai kedua runtime
```

## Batas tanggung jawab

- Client memiliki presentasi dan input lokal; jangan jadikan client otoritas progres, ekonomi, kepemilikan, atau penyimpanan.
- Server memvalidasi setiap data dari client dan menjadi otoritas untuk state penting.
- Shared hanya berisi kode atau definisi yang memang perlu digunakan kedua sisi. Jangan taruh rahasia atau state otoritatif di sana; tipe/kontrak bersama tidak menggantikan validasi server.
- Jaga entrypoint tetap tipis: mulai modul secara eksplisit ketika diperlukan, dengan urutan startup yang jelas. Hindari membuat service, manager, event bus, atau abstraksi tambahan tanpa kebutuhan nyata.
- Rojo memetakan hasil kompilasi `out/client`, `out/server`, dan `out/shared` ke Roblox services melalui `default.project.json`; jangan edit hasil generate secara manual.
