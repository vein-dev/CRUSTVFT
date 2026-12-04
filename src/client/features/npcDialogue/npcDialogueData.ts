export interface DialogueStep {
	tag: string;
	title: string;
	text: string;
	isCallout?: boolean;
	calloutHeader?: string;
}

export interface NpcDialogueConfig {
	speakerName: string;
	speakerRole: string;
	mainTitle: string;
	steps: DialogueStep[];
	fullMarkdown: string;
}

export const NPC_DIALOGUES: Record<string, NpcDialogueConfig> = {
	ProfGaiaAgro1: {
		speakerName: "Prof Gaia",
		speakerRole: "Eksplorasi Lereng Bawah Gunung Api",
		mainTitle: "Agro-Vulkanik: Kehidupan di Lereng Gunung Api",
		steps: [
			{
				tag: "Sambutan",
				title: "Sambutan",
				text: "Selamat datang di kawasan agro-vulkanik! Coba lihat sekelilingmu. Ada kebun yang ditanami warga, aliran sungai, dan mata air panas di dekat tepi hutan. Ketiganya menjadi bagian dari kehidupan di kawasan gunung api ini.",
			},
			{
				tag: "Kebun & Endapan",
				title: "Kebun dan endapan vulkanik",
				text: "Mengapa kita mempelajari kebun di area gunung api? Letusan dapat meninggalkan abu dan material vulkanik di permukaan. Abu yang baru jatuh bisa mengganggu tanaman. Namun, setelah material itu melapuk dan tanah dikelola, sebagian wilayah dapat dimanfaatkan untuk pertanian. Perubahan ini membutuhkan waktu; abu tidak langsung menjadi pupuk.",
			},
			{
				tag: "Mata Air Panas",
				title: "Mata air panas",
				text: "Mata air panas menunjukkan proses lain. Air tanah dapat dipanaskan oleh batuan panas di kedalaman, lalu keluar lagi melalui celah batuan. Jadi, di area ini kamu akan melihat pengaruh aktivitas vulkanik pada tanah serta gejala panas bumi pada air.",
			},
			{
				tag: "Arah Menjelajah",
				title: "Arah menjelajah",
				text: "Mulailah dengan mengamati kebun. Setelah itu, pelajari penjelasan tentang endapan vulkanik, lalu kunjungi mata air panas. Dekati objek atau ajak NPC di sekitarnya berbicara untuk membuka materi. Setelah selesai, kembali ke jalur utama untuk melanjutkan perjalanan.",
				isCallout: true,
				calloutHeader: "ARAH MENJELAJAH",
			},
		],
		fullMarkdown: `**Agro-Vulkanik: Kehidupan di Lereng Gunung Api**\n\n**Sambutan**\nSelamat datang di kawasan agro-vulkanik! Coba lihat sekelilingmu. Ada kebun yang ditanami warga, aliran sungai, dan mata air panas di dekat tepi hutan. Ketiganya menjadi bagian dari kehidupan di kawasan gunung api ini.\n\n**Kebun dan endapan vulkanik**\nMengapa kita mempelajari kebun di area gunung api? Letusan dapat meninggalkan abu dan material vulkanik di permukaan. Abu yang baru jatuh bisa mengganggu tanaman. Namun, setelah material itu melapuk dan tanah dikelola, sebagian wilayah dapat dimanfaatkan untuk pertanian. Perubahan ini membutuhkan waktu; abu tidak langsung menjadi pupuk.\n\n**Mata air panas**\nMata air panas menunjukkan proses lain. Air tanah dapat dipanaskan oleh batuan panas di kedalaman, lalu keluar lagi melalui celah batuan. Jadi, di area ini kamu akan melihat pengaruh aktivitas vulkanik pada tanah serta gejala panas bumi pada air.\n\n**Arah menjelajah**\nMulailah dengan mengamati kebun. Setelah itu, pelajari penjelasan tentang endapan vulkanik, lalu kunjungi mata air panas. Dekati objek atau ajak NPC di sekitarnya berbicara untuk membuka materi. Setelah selesai, kembali ke jalur utama untuk melanjutkan perjalanan.`,
	},
	ProfGaiaAgro2: {
		speakerName: "Prof Gaia",
		speakerRole: "Eksplorasi Lereng Bawah Gunung Api",
		mainTitle: "Pemanfaatan Lahan Kebun & Tanah Andosol",
		steps: [
			{
				tag: "Kebun & Pertanian",
				title: "Pemanfaatan Lahan & Tanah Andosol",
				text: "Kebun ini menggambarkan lahan yang sudah dapat ditanami. Di sejumlah kawasan gunung api, bahan vulkanik yang melapuk membentuk tanah Andosol yang dimanfaatkan untuk pertanian. Namun, tanaman tidak tumbuh baik hanya karena tanahnya berasal dari gunung api. Ketersediaan air, kondisi tanah, iklim, jenis tanaman, dan pengelolaan kebun juga berpengaruh.",
			},
		],
		fullMarkdown: `**Pemanfaatan Lahan Kebun & Tanah Andosol**\n\nKebun ini menggambarkan lahan yang sudah dapat ditanami. Di sejumlah kawasan gunung api, bahan vulkanik yang melapuk membentuk tanah Andosol yang dimanfaatkan untuk pertanian. Namun, tanaman tidak tumbuh baik hanya karena tanahnya berasal dari gunung api. Ketersediaan air, kondisi tanah, iklim, jenis tanaman, dan pengelolaan kebun juga berpengaruh.`,
	},
	ProfGaiaAgro3: {
		speakerName: "Prof Gaia",
		speakerRole: "Eksplorasi Lereng Bawah Gunung Api",
		mainTitle: "Endapan Vulkanik & Proses Pembentukan Tanah",
		steps: [
			{
				tag: "Endapan Vulkanik",
				title: "Material Vulkanik & Kesuburan Tanah",
				text: "Ketika gunung api meletus, abu dan material lain dapat mengendap di permukaan. Abu yang baru jatuh belum membuat tanah langsung subur. Jika menutupi tanaman, abu justru dapat merusaknya. Seiring waktu, material vulkanik melapuk dan sebagian mineralnya dapat menjadi sumber unsur hara bagi tanaman. Jadi, manfaatnya bagi pertanian muncul melalui proses pembentukan tanah, bukan seketika setelah letusan.",
			},
		],
		fullMarkdown: `**Endapan Vulkanik & Proses Pembentukan Tanah**\n\nKetika gunung api meletus, abu dan material lain dapat mengendap di permukaan. Abu yang baru jatuh belum membuat tanah langsung subur. Jika menutupi tanaman, abu justru dapat merusaknya. Seiring waktu, material vulkanik melapuk dan sebagian mineralnya dapat menjadi sumber unsur hara bagi tanaman. Jadi, manfaatnya bagi pertanian muncul melalui proses pembentukan tanah, bukan seketika setelah letusan.`,
	},
	ProfGaiaAgro4: {
		speakerName: "Prof Gaia",
		speakerRole: "Eksplorasi Lereng Bawah Gunung Api",
		mainTitle: "Gejala Panas Bumi: Mata Air Panas",
		steps: [
			{
				tag: "Panas Bumi",
				title: "Mata Air Panas & Panas Bumi",
				text: "Air dapat meresap melalui celah batuan, dipanaskan di kedalaman, lalu naik kembali ke permukaan sebagai mata air panas. Ini adalah gejala panas bumi yang dapat ditemukan di kawasan gunung api. Mata air panas memperlihatkan bahwa panas di bawah permukaan memengaruhi air tanah; keberadaannya sendiri tidak berarti gunung api akan segera meletus.",
			},
		],
		fullMarkdown: `**Gejala Panas Bumi: Mata Air Panas**\n\nAir dapat meresap melalui celah batuan, dipanaskan di kedalaman, lalu naik kembali ke permukaan sebagai mata air panas. Ini adalah gejala panas bumi yang dapat ditemukan di kawasan gunung api. Mata air panas memperlihatkan bahwa panas di bawah permukaan memengaruhi air tanah; keberadaannya sendiri tidak berarti gunung api akan segera meletus.`,
	},
};

export const NPC_DATA = NPC_DIALOGUES.ProfGaiaAgro1;

export function getNpcDialogue(npcId?: string): NpcDialogueConfig {
	if (!npcId) return NPC_DIALOGUES.ProfGaiaAgro1;
	const clean = npcId.gsub("%s+", "")[0];
	if (clean === "ProfGaiaAgro4") {
		return NPC_DIALOGUES.ProfGaiaAgro4;
	}
	if (clean === "ProfGaiaAgro3") {
		return NPC_DIALOGUES.ProfGaiaAgro3;
	}
	if (clean === "ProfGaiaAgro2") {
		return NPC_DIALOGUES.ProfGaiaAgro2;
	}
	if (clean === "ProfGaiaAgro1" || clean === "MRGeoNPC" || clean === "Farmer" || clean === "ProfGaia") {
		return NPC_DIALOGUES.ProfGaiaAgro1;
	}
	return NPC_DIALOGUES[clean] ?? NPC_DIALOGUES[npcId] ?? NPC_DIALOGUES.ProfGaiaAgro1;
}
