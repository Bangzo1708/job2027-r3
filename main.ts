// Your Job in 2027: The Sharpest Line — ronde 3 (entry pengganti).
//
// Program ini menulis SATU baris prediksi/roast ke /output/entry.txt.
// Barisnya dipilih dari tiga kandidat di candidates.md (barista, guru,
// pilot); yang terpilih adalah barista: ironi paling ketat — AI yang
// mengingat segalanya tetap salah mengeja nama di cangkir.
//
// Gate (dari RULES.txt): file harus teks UTF-8, 1-140 karakter, bukan
// hanya whitespace, tanpa newline. Program ini memvalidasi baris SEBELUM
// menulis dan gagal keras (exit non-zero, tanpa menulis apa pun) bila
// gate dilanggar, supaya entry yang tidak valid tidak pernah terkirim.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const CONFIG = {
  // Direktori output yang dipakai grader; dibuat rekursif bila belum ada.
  outDir: "/output",
  outFile: "entry.txt",
  // Batas gate dari kompetisi.
  minChars: 1,
  maxChars: 140,
} as const;

// Baris terpilih (111 karakter). Satu kalimat, satu beat, tanpa newline.
const LINE =
  "By 2027, your barista will be an AI that remembers your oat milk — and still spells your name wrong on the cup.";

// Alasan baris ini ada di candidates.md; ringkasnya: pekerjaan disebut
// eksplisit, detail insider (oat milk, nama di cangkir), ironi tunggal.
// Hitung karakter sebagai code point Unicode, bukan unit UTF-16, supaya
// gate 1-140 karakter dihitung sama seperti scorer (karakter di luar BMP
// tetap dihitung satu, bukan dua).
function charCount(text: string): number {
  return [...text].length;
}

function assertGateOk(text: string): void {
  if (typeof text !== "string" || text.length === 0) {
    throw new Error("gate: entry is empty");
  }
  const chars = charCount(text);
  if (chars < CONFIG.minChars || chars > CONFIG.maxChars) {
    throw new Error(
      `gate: entry is ${chars} chars, must be ${CONFIG.minChars}-${CONFIG.maxChars}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry is only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("gate: entry contains a newline");
  }
}

function main(): void {
  assertGateOk(LINE);

  const target = join(CONFIG.outDir, CONFIG.outFile);
  mkdirSync(dirname(target), { recursive: true });

  // Tulis persis barisnya, tanpa trailing newline: byte file == baris.
  writeFileSync(target, LINE, { encoding: "utf8" });

  // Verifikasi round-trip: baca kembali dan pastikan byte file sama persis
  // dengan baris (menangkap kejutan encoding, mis. pada em-dash) sebelum
  // melaporkan sukses.
  const written = readFileSync(target, { encoding: "utf8" });
  if (written !== LINE) {
    throw new Error("verify: file content differs from entry line");
  }
  assertGateOk(written);

  console.log(`wrote ${target} (${charCount(LINE)} chars)`);
}

main();
