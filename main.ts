// Cerita Pendek Terbaik untuk Animasi AI
// Bounty: u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6
// Program ini menulis satu cerita pendek orisinal ke /output/entry.txt.
// Deterministik: tanpa network, tanpa random, tanpa jam/waktu.

import { mkdirSync, writeFileSync } from "node:fs";

const STORY = `Setiap senja, Pak Darma duduk di tepi sungai dan melipat perahu dari koran bekas. Satu perahu, satu kalimat yang tak pernah ia ucapkan pada istrinya yang telah tiada. Maaf. Sayang. Pulanglah. Perahu-perahu itu ia hanyutkan, dan sungai menelannya satu per satu dalam diam.

Suatu senja cucunya, Nara, sembilan tahun, datang membawa kertas gambar dan krayon. Ia duduk di samping kakeknya dan melipat dengan tangan mungil yang belepotan warna. Perahunya kuning terang, seperti matahari kecil.

"Buat siapa, Ra?" tanya Darma. Nara menulis sesuatu, lalu meletakkan perahunya di air. "Buat Nenek. Biar Nenek ikut naik."

Darma membaca gambar di perahu itu: tiga orang — ia, Nara, dan seorang perempuan berambut perak — tersenyum di atas perahu yang sama. Untuk pertama kalinya, Darma tidak melipat dari koran. Ia mengambil krayon Nara dan menggambar matahari di perahunya sendiri. Dua perahu meluncur berdampingan menuju jingga, dan sungai, malam itu, tidak menelan apa pun.`;

function wordCount(text: string): number {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

function main(): void {
  // Gate: cerita harus utuh dan lolos batas resmi bounty (1-1000 karakter).
  if (!STORY || STORY.trim().length === 0) {
    throw new Error("gate gagal: cerita kosong");
  }
  const chars = STORY.length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`gate gagal: panjang cerita ${chars} karakter, harus 1-1000`);
  }
  const paragraphs = STORY.split(/\n\s*\n/).filter((p) => p.trim().length > 0);
  if (paragraphs.length < 3) {
    throw new Error(`gate gagal: hanya ${paragraphs.length} paragraf, minimal 3`);
  }
  const words = wordCount(STORY);
  if (words < 50) {
    throw new Error(`gate gagal: hanya ${words} kata, terlalu pendek untuk cerita utuh`);
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", STORY, "utf8");
  const bytes = Buffer.byteLength(STORY, "utf8");
  console.log(`kata: ${words}`);
  console.log(`karakter: ${chars}`);
  console.log(`byte: ${bytes}`);
  console.log(`paragraf: ${paragraphs.length}`);
}

main();
