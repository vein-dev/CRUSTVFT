export interface LearningTopic {
	id: string;
	code: string;
	title: string;
	body: string;
	imageId?: string;
	illustrationNote?: string;
	pptRef?: string;
}

export const LEARNING_TOPICS: LearningTopic[] = [
	{
		id: "LAB-01",
		code: "LAB-01",
		title: "Apa Itu Vulkanisme?",
		body: "Vulkanisme merupakan seluruh proses yang berkaitan dengan pergerakan magma di bawah permukaan Bumi dan keluarnya magma ke permukaan. Magma adalah batuan cair atau sebagian cair yang berada di bawah permukaan. Ketika keluar, magma disebut lava. Tidak semua magma mencapai permukaan; sebagian menyusup dan membeku sebagai batuan beku intrusif.",
		imageId: "rbxassetid://110114076008477",
		illustrationNote:
			"Penampang gunung api dengan lokasi magma, saluran, dan lava. Gunakan ilustrasi PPT slide 6–7 sebagai acuan.",
		pptRef: "PPT: 6–7",
	},
	{
		id: "LAB-02",
		code: "LAB-02",
		title: "Mengapa Ada Banyak Gunung Api di Indonesia?",
		body: "Banyak gunung api Indonesia berkaitan dengan pertemuan lempeng tektonik. Pada zona subduksi, satu lempeng menunjam ke bawah lempeng lainnya. Fluida dari lempeng yang menunjam dapat memicu peleburan sebagian batuan mantel. Magma yang terbentuk kemudian dapat bergerak naik dan membangun sistem gunung api.",
		imageId: "rbxassetid://97152922365266",
		illustrationNote: "Diagram subduksi dengan panah lempeng, pembentukan magma, dan gunung api.",
		pptRef: "PPT: 8–10",
	},
	{
		id: "LAB-03",
		code: "LAB-03",
		title: "Pola Persebaran Gunung Api",
		body: "Gunung api tidak tersebar secara acak. Di sebagian wilayah Indonesia, seperti Sumatera dan Jawa, lokasinya membentuk jalur memanjang yang berkaitan dengan sistem subduksi. Pola tersebut dapat dikenali melalui pengamatan peta, posisi titik, dan arah jalurnya. Tidak semua gunung api berada tepat di batas lempeng, misalnya gunung api yang terkait hotspot.",
		imageId: "rbxassetid://117400432008486",
		illustrationNote:
			"Peta Indonesia bertitik gunung api, area fokus Sumatera–Jawa, dan legenda; hindari garis lurus tunggal untuk semua pulau.",
		pptRef: "PPT: 8; 20–21",
	},
	{
		id: "LAB-04",
		code: "LAB-04",
		title: "Mengapa Bentuk Gunung Api Berbeda?",
		body: "Gunung api perisai umumnya memiliki lereng luas dan landai karena dibangun terutama oleh aliran lava yang relatif encer. Gunung api strato atau komposit berbentuk kerucut dan tersusun dari lapisan lava serta material piroklastik. Perbedaan bentuk mencerminkan sejarah erupsi, sifat magma, dan proses pembentukannya; bukan hanya satu peristiwa letusan.",
		imageId: "rbxassetid://140164418830839",
	},
];

export function getLearningTopicIndex(topicId: string): number {
	for (let i = 0; i < LEARNING_TOPICS.size(); i++) {
		if (LEARNING_TOPICS[i].id === topicId) {
			return i;
		}
	}
	return 0;
}
