import { useEffect, useState } from "react";

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";
export const DEMO = import.meta.env.VITE_DEMO_LOGIN === "true";

const TOKEN_KEY = "sman104-token";

export const getToken = () => {
  try { return sessionStorage.getItem(TOKEN_KEY); } catch { return null; }
};
export const setToken = (t) => {
  try {
    if (t) sessionStorage.setItem(TOKEN_KEY, t);
    else sessionStorage.removeItem(TOKEN_KEY);
  } catch { /* abaikan */ }
};

const authHeader = (token) => (token ? { Authorization: `Bearer ${token}` } : {});
const beriTahuSesiBerakhir = (res, token) => {
  if (res.status === 401 && token) window.dispatchEvent(new Event("sman:unauthorized"));
};

// Penanya kata sandi: didaftarkan oleh SandiUlangProvider (lihat context/SandiUlang.jsx).
let penanyaSandi = null;
export const daftarkanPenanyaSandi = (fn) => { penanyaSandi = fn; };

export async function api(path, { method = "GET", body } = {}, sudahUlang = false) {
  const token = getToken();
  const isForm = typeof FormData !== "undefined" && body instanceof FormData;
  const res = await fetch(API_URL + path, {
    method,
    headers: {
      Accept: "application/json",
      ...(body && !isForm ? { "Content-Type": "application/json" } : {}),
      ...authHeader(token),
    },
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    // Aksi sensitif: server minta konfirmasi kata sandi. Tanyakan, lalu ulangi permintaan satu kali.
    if (res.status === 428 && data?.perlu_sandi && penanyaSandi && !sudahUlang) {
      if (await penanyaSandi()) return api(path, { method, body }, true);
      const batal = new Error("Konfirmasi kata sandi dibatalkan.");
      batal.status = 428;
      throw batal;
    }
    // Token kedaluwarsa/dicabut/akun nonaktif: beri tahu aplikasi agar keluar otomatis.
    beriTahuSesiBerakhir(res, token);
    const err = new Error(data?.message || `Permintaan gagal (${res.status})`);
    err.status = res.status;
    err.errors = data?.errors;
    throw err;
  }
  return data;
}

export function useFetch(path) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  useEffect(() => {
    if (!path) return undefined; // path kosong = tidak usah memanggil server
    let batal = false;
    api(path)
      .then((data) => !batal && setState({ data, loading: false, error: null }))
      .catch((e) => !batal && setState({ data: null, loading: false, error: e.message }));
    return () => { batal = true; };
  }, [path]);
  return path ? state : { data: null, loading: false, error: null };
}

const lampiranViewer = new Map();
let pemeriksaViewer = null;
let pendengarPageHideTerpasang = false;

function pantauViewer() {
  if (pemeriksaViewer !== null) return;

  pemeriksaViewer = window.setInterval(() => {
    for (const [win, url] of lampiranViewer) {
      if (!win.closed) continue;
      URL.revokeObjectURL(url);
      lampiranViewer.delete(win);
    }

    if (lampiranViewer.size === 0) {
      window.clearInterval(pemeriksaViewer);
      pemeriksaViewer = null;
    }
  }, 1000);

  if (!pendengarPageHideTerpasang) {
    window.addEventListener("pagehide", (event) => {
      if (event.persisted) return;
      if (pemeriksaViewer !== null) window.clearInterval(pemeriksaViewer);
      pemeriksaViewer = null;
      lampiranViewer.clear();
    });
    pendengarPageHideTerpasang = true;
  }
}

function tampilkanBlobDiViewer(win, blob) {
  let url;
  try {
    const doc = win.document;
    url = win.URL.createObjectURL(blob);
    doc.title = "Lampiran";
    doc.documentElement.style.height = "100%";
    doc.body.style.cssText = "height:100%;margin:0";

    const frame = doc.createElement("iframe");
    frame.title = "Lampiran";
    frame.src = url;
    frame.style.cssText = "display:block;width:100%;height:100%;border:0";
    doc.body.replaceChildren(frame);

    lampiranViewer.set(win, url);
    pantauViewer();
  } catch (error) {
    if (url) URL.revokeObjectURL(url);
    win.close();
    throw error;
  }
}

// Buka file lampiran yang dilindungi login (token dikirim lewat header).
export async function bukaLampiran(path) {
  const win = window.open("", "_blank");
  const token = getToken();
  try {
    if (!win) throw new Error("Popup diblokir. Izinkan popup untuk membuka lampiran.");
    const res = await fetch(API_URL + path, { headers: authHeader(token) });
    if (!res.ok) {
      beriTahuSesiBerakhir(res, token);
      const data = await res.json().catch(() => null);
      const err = new Error(data?.message || "File tidak dapat dibuka.");
      err.status = res.status;
      throw err;
    }
    const blob = await res.blob();
    tampilkanBlobDiViewer(win, blob);
  } catch (e) {
    if (win) win.close();
    throw e;
  }
}

// Unduh file yang dilindungi login ke perangkat (token dikirim lewat header).
export async function unduhBerkas(path, nama = "dokumen") {
  const res = await fetch(API_URL + path, { headers: { Authorization: `Bearer ${getToken()}` } });
  if (!res.ok) {
    const pesan = (await res.json().catch(() => null))?.message;
    throw new Error(pesan || "File tidak dapat diunduh.");
  }
  const url = URL.createObjectURL(await res.blob());
  const a = document.createElement("a");
  a.href = url;
  a.download = nama;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Beri tahu server bahwa pengguna keluar (mencabut token). Gagal pun tidak masalah.
export function keluarDiServer() {
  return api("/logout", { method: "POST" }).catch(() => {});
}