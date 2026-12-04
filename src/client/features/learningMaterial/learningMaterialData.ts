export type LearningZoneId = "Z0" | "Z1" | "Z2" | "Z3";

export interface LearningTopic {
	id: string;
	code: string;
	title: string;
	body: string;
	imageId?: string;
	illustrationNote?: string;
	pptRef?: string;
}

export interface LearningZone {
	id: LearningZoneId;
	code: string;
	name: string;
	shortName: string;
	topics: LearningTopic[];
}

export const LEARNING_ZONES: LearningZone[] = [
	{
		id: "Z0",
		code: "Z0",
		name: "Laboratorium Geospasial",
		shortName: "Z0 • Lab",
		topics: [
			{
				id: "LAB-01",
				code: "LAB-01",
				title: "Apa Itu Vulkanisme?",
				body: "Vulkanisme merupakan seluruh proses yang berkaitan dengan pergerakan magma di bawah permukaan Bumi dan keluarnya magma ke permukaan. Magma adalah batuan cair atau sebagian cair yang berada di bawah permukaan. Ketika keluar, magma disebut lava. Tidak semua magma mencapai permukaan; sebagian menyusup dan membeku sebagai batuan beku intrusif.",
				imageId: "rbxassetid://110114076008477",
				illustrationNote:
					"Penampang gunung api dengan lokasi magma, saluran, dan lava. Gunakan ilustrasi PPT slide 6–7 sebagai acuan.",
				pptRef: "PPT: slide 6–7",
			},
			{
				id: "LAB-02",
				code: "LAB-02",
				title: "Mengapa Ada Banyak Gunung Api di Indonesia?",
				body: "Banyak gunung api Indonesia berkaitan dengan pertemuan lempeng tektonik. Pada zona subduksi, satu lempeng menunjam ke bawah lempeng lainnya. Fluida dari lempeng yang menunjam dapat memicu peleburan sebagian batuan mantel. Magma yang terbentuk kemudian dapat bergerak naik dan membangun sistem gunung api.",
				imageId: "rbxassetid://97152922365266",
				illustrationNote: "Diagram subduksi dengan panah lempeng, pembentukan magma, dan gunung api.",
				pptRef: "PPT: slide 8–10",
			},
			{
				id: "LAB-03",
				code: "LAB-03",
				title: "Pola Persebaran Gunung Api",
				body: "Gunung api tidak tersebar secara acak. Di sebagian wilayah Indonesia, seperti Sumatera dan Jawa, lokasinya membentuk jalur memanjang yang berkaitan dengan sistem subduksi. Pola tersebut dapat dikenali melalui pengamatan peta, posisi titik, dan arah jalurnya. Tidak semua gunung api berada tepat di batas lempeng, misalnya gunung api yang terkait hotspot.",
				imageId: "rbxassetid://117400432008486",
				illustrationNote:
					"Peta Indonesia bertitik gunung api, area fokus Sumatera–Jawa, dan legenda; hindari garis lurus tunggal untuk semua pulau.",
				pptRef: "PPT: slide 8; 20–21",
			},
			{
				id: "LAB-04",
				code: "LAB-04",
				title: "Mengapa Bentuk Gunung Api Berbeda?",
				body: "Gunung api perisai umumnya memiliki lereng luas dan landai karena dibangun terutama oleh aliran lava yang relatif encer. Gunung api strato atau komposit berbentuk kerucut dan tersusun dari lapisan lava serta material piroklastik. Perbedaan bentuk mencerminkan sejarah erupsi, sifat magma, dan proses pembentukannya; bukan hanya satu peristiwa letusan.",
				imageId: "rbxassetid://140164418830839",
				illustrationNote:
					"Dua model strato dan perisai berdampingan, label kemiringan dan jenis produk erupsi.",
				pptRef: "PPT: slide 15–22",
			},
		],
	},
	{
		id: "Z1",
		code: "Z1",
		name: "Agro-Vulkanik / Lereng Bawah",
		shortName: "Z1 • Agro",
		topics: [
			{
				id: "AGRO-01",
				code: "AGRO-01",
				title: "Dari Endapan Vulkanik Menjadi Tanah",
				body: "Abu dan batuan vulkanik yang mengendap di permukaan mengalami pelapukan fisik, kimia, dan biologis. Dalam jangka waktu tertentu, pelapukan serta penambahan bahan organik membentuk tanah. Proses tersebut dapat melepaskan mineral dan unsur hara. Abu segar tidak otomatis membuat lahan subur; pada kondisi tertentu justru merusak tanaman.",
				imageId: "rbxassetid://138933954704769",
				illustrationNote:
					"Penampang tanah: endapan batuan/abu lama → tanah berkembang → akar tanaman; tampilkan skala waktu simbolis.",
				pptRef: "PPT: slide 36–37, 40",
			},
			{
				id: "AGRO-02",
				code: "AGRO-02",
				title: "Mengapa Ada Perkebunan di Lereng Gunung Api?",
				body: "Sebagian tanah yang berkembang dari material vulkanik memiliki sifat yang mendukung pertumbuhan tanaman. Kesuburannya juga dipengaruhi iklim, air, bahan organik, kemiringan lereng, dan pengelolaan pertanian. Karena itu, perkebunan pada lereng gunung api merupakan hasil interaksi proses geologi dan kegiatan manusia.",
				imageId: "rbxassetid://90392402453223",
				illustrationNote:
					"Visual kebun dengan lapisan tanah dan panah unsur hara, air, dan bahan organik.",
				pptRef: "PPT: slide 35–37, 40–41",
			},
			{
				id: "AGRO-03",
				code: "AGRO-03",
				title: "Bagaimana Mata Air Panas Terbentuk?",
				body: "Air hujan dapat meresap melalui pori dan rekahan batuan. Saat bersirkulasi lebih dalam, air dipanaskan oleh batuan panas pada sistem panas bumi. Air kemudian dapat naik kembali melalui jalur permeabel dan muncul sebagai mata air panas. Mata air panas bukan bukti bahwa letusan akan segera terjadi, dan airnya belum tentu aman untuk disentuh.",
				imageId: "rbxassetid://100518148885772",
				illustrationNote: "Diagram siklus air hujan → infiltrasi → pemanasan → keluarnya air panas.",
				pptRef: "PPT: slide 30–32, 38",
			},
			{
				id: "AGRO-04",
				code: "AGRO-04",
				title: "Peran Sungai di Kawasan Vulkanik",
				body: "Sungai mengalir dari tempat tinggi ke tempat lebih rendah dan dapat mengangkut sedimen, termasuk material vulkanik yang telah diendapkan. Ketika material vulkanik bercampur air dan mengalir melalui lembah, aliran tersebut dapat disebut lahar. Lahar berbeda dengan lava, yaitu magma yang sudah mencapai permukaan.",
				imageId: "rbxassetid://122794658405244",
				illustrationNote:
					"Dua gambar pembeda: lava merah pijar dan lahar berupa aliran air-sedimen di lembah.",
				pptRef: "PPT: slide 24, 34, 40–41",
			},
		],
	},
	{
		id: "Z2",
		code: "Z2",
		name: "Pendakian / Lereng Menengah",
		shortName: "Z2 • Pendakian",
		topics: [
			{
				id: "PEND-01",
				code: "PEND-01",
				title: "Gejala yang Dipantau Menjelang Erupsi",
				body: "Aktivitas gunung api dapat dipantau melalui kegempaan, deformasi, gas, suhu, dan perubahan aktivitas kawah. Perubahan indikator-indikator tersebut harus ditafsirkan bersama oleh ahli. Tidak ada satu gejala yang dapat memastikan waktu erupsi secara tepat. Perubahan debit sungai atau suhu setempat saja tidak boleh dianggap bukti pasti letusan.",
				imageId: "rbxassetid://86449121425427",
				illustrationNote:
					"Infografik empat ikon: seismograf, deformasi lereng, gas/suhu, kawah; sertakan teks “perlu pemantauan gabungan”.",
				pptRef: "PPT: slide 28",
			},
			{
				id: "PEND-02",
				code: "PEND-02",
				title: "Lereng dan Perubahan Lingkungan",
				body: "Ketika melewati lereng gunung api, siswa dapat mengamati perbedaan elevasi, bentuk relief, dan vegetasi. Suhu udara secara umum cenderung lebih rendah pada ketinggian yang lebih besar, tetapi kondisi aktual dipengaruhi cuaca dan lingkungan. Pengamatan perubahan lereng perlu didukung oleh penanda elevasi atau peta, bukan hanya perkiraan visual.",
				imageId: "rbxassetid://90083381269157",
				illustrationNote:
					"Profil ketinggian 3 titik dengan penanda elevasi dan contoh tutupan vegetasi; tanpa angka suhu yang dipresentasikan sebagai data nyata.",
				pptRef: "PPT: slide 28 (materi pendukung)",
			},
			{
				id: "PEND-03",
				code: "PEND-03",
				title: "Lahar Mengikuti Lembah dan Aliran Air",
				body: "Lahar adalah campuran air dan material vulkanik yang dapat bergerak melalui alur sungai serta lembah. Pada skenario peta, aliran mengikuti jalur dari bagian hulu ke hilir. Membaca urutan lokasi sepanjang alur membantu memahami konektivitas bentang alam. Arah dan area dampak sesungguhnya memerlukan data topografi serta pemetaan resmi.",
				imageId: "rbxassetid://78918572648305",
				illustrationNote:
					"Peta sederhana sungai berkelok dari hulu ke hilir dengan titik A–B–C dan arah panah.",
				pptRef: "PPT: slide 24, 34",
			},
			{
				id: "PEND-04",
				code: "PEND-04",
				title: "Jarak dari Kawah: Apa yang Bisa Disimpulkan?",
				body: "Jarak merupakan ukuran kedekatan antarlokasi. Peta dengan skala memungkinkan perbandingan lokasi yang lebih dekat atau lebih jauh dari kawah. Namun, bahaya vulkanik nyata tidak hanya ditentukan oleh jarak: jenis erupsi, arah sebaran, topografi, dan jalur aliran juga berpengaruh. Karena itu, latihan kedekatan tidak boleh diperlakukan sebagai peta keselamatan resmi.",
				imageId: "rbxassetid://100233479204646",
				illustrationNote:
					"Denah skenario dengan kawah dan lokasi P, Q, R; skala, garis jarak, serta legenda “ilustrasi”.",
				pptRef: "PPT: slide 28, 34",
			},
		],
	},
	{
		id: "Z3",
		code: "Z3",
		name: "Morfologi Kawah / Area Puncak",
		shortName: "Z3 • Kawah",
		topics: [
			{
				id: "KAWAH-01",
				code: "KAWAH-01",
				title: "Anatomi Gunung Api",
				body: "Sistem gunung api dapat meliputi reservoir magma, saluran magma, rekahan, dan lubang erupsi. Reservoir magma merupakan tempat akumulasi magma yang tidak selalu berbentuk satu ruang kosong besar. Saluran menghubungkan daerah magma dengan permukaan, sementara kawah merupakan cekungan di sekitar pusat erupsi.",
				imageId: "rbxassetid://110114076008477",
				illustrationNote:
					"Penampang 3D dengan penanda reservoir, saluran, dike/sill, lubang erupsi, dan kawah.",
				pptRef: "PPT: slide 12–14, 44",
			},
			{
				id: "KAWAH-02",
				code: "KAWAH-02",
				title: "Intrusi dan Ekstrusi",
				body: "Intrusi terjadi ketika magma menyusup ke batuan di bawah permukaan dan dapat membeku menjadi tubuh batuan, misalnya dike dan sill. Ekstrusi terjadi saat magma mencapai permukaan sebagai lava atau menghasilkan material erupsi. Perbedaan keduanya terutama terletak pada apakah material mencapai permukaan atau tetap berada di bawahnya.",
				imageId: "rbxassetid://92133584820429",
				illustrationNote:
					"Penampang dua panel berwarna: dike/sill di dalam batuan versus lava pada permukaan.",
				pptRef: "PPT: slide 12–14",
			},
			{
				id: "KAWAH-03",
				code: "KAWAH-03",
				title: "Kawah, Kaldera, dan Cakupan Ruang",
				body: "Kawah adalah cekungan yang umumnya berada di sekitar lubang erupsi gunung api. Kaldera merupakan cekungan vulkanik yang lebih luas dan sering berkaitan dengan keruntuhan bagian atas sistem setelah erupsi besar. Pada contoh tertentu, sebuah kawah dapat berada di dalam kawasan kaldera yang lebih besar. Perhatikan bentuk batas untuk menentukan posisi relatif objek.",
				imageId: "rbxassetid://114894398066581",
				illustrationNote:
					"Peta tampak atas dengan batas kaldera dan titik kawah di dalamnya, serta batas visual yang mudah dibaca.",
				pptRef: "PPT: slide 22, 43",
			},
			{
				id: "KAWAH-04",
				code: "KAWAH-04",
				title: "Material dan Fenomena Erupsi",
				body: "Erupsi dapat menghasilkan lava, abu vulkanik, lapili, bom atau blok vulkanik, gas, dan pada kondisi tertentu aliran piroklastik. Abu berukuran kurang dari 2 mm, lapili sekitar 2–64 mm, sedangkan bom dan blok lebih dari 64 mm. Tidak semua material muncul pada setiap erupsi; karakter letusan dipengaruhi sifat magma, gas, dan interaksi dengan air.",
				imageId: "rbxassetid://113235516717033",
				illustrationNote:
					"Galeri contoh sampel abu, lapili, bom/blok, lava, dan gas; gunakan model berlabel tanpa menampilkan bahaya aktif yang harus didekati.",
				pptRef: "PPT: slide 15–18, 23–26, 29",
			},
		],
	},
];

export const TOTAL_LEARNING_TOPICS = LEARNING_ZONES.reduce(
	(acc, zone) => acc + zone.topics.size(),
	0,
);

export function findLearningLocation(topicId: string): { zoneIndex: number; topicIndex: number } {
	for (let zi = 0; zi < LEARNING_ZONES.size(); zi++) {
		const topics = LEARNING_ZONES[zi].topics;
		for (let ti = 0; ti < topics.size(); ti++) {
			if (topics[ti].id === topicId) {
				return { zoneIndex: zi, topicIndex: ti };
			}
		}
	}
	return { zoneIndex: 0, topicIndex: 0 };
}
