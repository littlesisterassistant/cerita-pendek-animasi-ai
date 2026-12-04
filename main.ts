import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const story = `Setiap Jumat malam, Pak Wiryo memutar proyektor Bioskop Rex yang sudah tutup dua puluh tahun. Kursi merahnya kosong, debu menari dalam sorot lampu, dan layar itu hanya menerima cahaya — rol filmnya hangus terbakar tahun 1998. "Filmnya masih jalan," katanya pada keheningan, "asal ada yang menonton."

Suatu Jumat, pintu berderit. Lestari duduk sambil memeluk kaleng film. "Ayah saya dulu penjaga pintu di sini," katanya. "Ia menyimpan ini."

Wiryo memasang rol itu dengan tangan gemetar. Layar menyala — bukan film bioskop, melainkan rekaman malam pembukaan Rex: kerumunan tertawa di bawah lampu gantung, dan di antara mereka, seorang bocah kurus menatap layar dengan mulut terbuka.

Bocah itu Wiryo.

Lestari tersenyum. "Sekarang ada yang menonton," katanya. Dan untuk pertama kalinya dalam dua puluh tahun, Wiryo duduk di kursi penonton — menonton dirinya sendiri yang masih percaya pada cahaya.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story, "utf8");
