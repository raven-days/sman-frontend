
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const knownRoutes = [
  "/",
  "/login",
  "/masuk",
  "/lupa-kata-sandi",
  "/cek-status",
  "/layanan",
  "/layanan/kepegawaian",
  "/layanan/aset",
  "/layanan/anggaran",
  "/layanan/administrasi-persuratan",
  "/layanan/kebersihan-keamanan",
  "/pengumuman",
  "/kontak",
  "/ajukan",
  "/akun",
  "/ganti-sandi",
  "/pengajuan",
  "/petugas",
  "/dokumen",
  "/surat-keputusan",
  "/tu",
  "/tu/layanan",
  "/tu/sk",
  "/tu/pegawai",
  "/tu/siswa",
  "/tu/anggaran",
  "/tu/pengumuman",
  "/tu/banner",
  "/tu/kontak",
  "/tu/aset",
  "/tu/dokumentasi",
  "/admin",
  "/admin/akun",
  "/admin/permintaan-reset",
  "/admin/audit",
  "/admin/sk",
  "/denah",
  "/admin/pegawai",
  "/admin/pengumuman",
];

function isKnownRoute(path) {
  if (knownRoutes.includes(path)) return true;

  const patterns = [
    /^\/layanan\/pengajuan\/[^/]+$/,
    /^\/layanan\/[^/]+$/,
    /^\/pengumuman\/[^/]+$/,
    /^\/pengajuan\/[^/]+$/,
    /^\/petugas\/[^/]+$/,
  ];

  return patterns.some((pattern) => pattern.test(path));
}


function http404Plugin() {
  return {
    name: "local-http-404",

    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (
          (req.method !== "GET" && req.method !== "HEAD") ||
          !req.headers.accept?.includes("text/html")
        ) {
          return next();
        }

        let path;

        try {
          path = decodeURIComponent(
            new URL(req.url, "http://localhost").pathname
          );
        } catch {
          return next();
        }

        if (
          path.startsWith("/src/") ||
          path.startsWith("/node_modules/") ||
          path.startsWith("/@") ||
          path.includes(".") ||
          isKnownRoute(path)
        ) {
          return next();
        }

        const originalEnd = res.end;

        res.end = function (...args) {
          if (!res.headersSent) {
            res.statusCode = 404;
          }

          return originalEnd.apply(this, args);
        };

        next();
      });
    },
  };
}


export default defineConfig({
  plugins: [react(), tailwindcss(), http404Plugin()],

  server: {
    headers: {
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "SAMEORIGIN",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Content-Security-Policy-Report-Only":
        "default-src 'self'; " +
        "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com; " +
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
        "font-src 'self' https://fonts.gstatic.com; " +
        "img-src 'self' data: blob: http://localhost:8000; " +
        "connect-src 'self' http://localhost:8000 https://challenges.cloudflare.com ws://localhost:5173; " +
        "frame-src 'self' https://www.google.com https://challenges.cloudflare.com; " +
        "object-src 'none'; " +
        "base-uri 'self'; " +
        "form-action 'self'",
    },
  },
});
