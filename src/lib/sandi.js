export const ATURAN_SANDI = [
  { id: "min", label: "Minimal 8 karakter", cek: (s) => s.length >= 8 },
  { id: "besar", label: "Ada huruf kapital (A-Z)", cek: (s) => /[A-Z]/.test(s) },
  { id: "kecil", label: "Ada huruf kecil (a-z)", cek: (s) => /[a-z]/.test(s) },
  { id: "angka", label: "Ada angka (0-9)", cek: (s) => /\d/.test(s) },
  { id: "simbol", label: "Ada simbol (misalnya ! @ # $ %)", cek: (s) => /[^A-Za-z0-9\s]/.test(s) },
];

export const sandiKuat = (s) => ATURAN_SANDI.every((a) => a.cek(s));