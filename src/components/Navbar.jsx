import { useEffect, useId, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
  ArrowUpRightIcon,
  UserCircleIcon,
  DocumentPlusIcon,
} from "@heroicons/react/24/outline";

import { SERVICES } from "../data/content";
import { useApp } from "../context/AppState";
import { useToast } from "../context/Toast";
import LogoBar from "./LogoBar";
import Wordmark from "./Wordmark";
import { keluarDiServer } from "../lib/api";
import gigiBalangAtas from "../assets/betawi/gigi-balang-strip-atas.webp";

/* ================= DATA ================= */
const SITE = {
  name: "LASempat",
  school: "Layanan Tata Usaha SMAN 104 Jakarta",
  // Ganti dengan alamat website sekolah yang sebenarnya
  schoolWebsite: "https://sman104jakarta.sch.id/",
};

// Tujuan tombol "Ajukan Layanan" untuk pengunjung yang belum masuk (kartu biru di halaman layanan).
const ALAMAT_AJUKAN = "/layanan/administrasi-persuratan#layanan-umum";

const MENU = [
  { label: "Beranda", href: "/" },
  {
    label: "Layanan",
    href: "/layanan",
    children: SERVICES.map((s) => ({ label: s.title, href: `/layanan/${s.slug}` })),
  },
  { label: "Cek Status", href: "/cek-status" },
  { label: "Pengumuman", href: "/pengumuman" },
  { label: "Kontak", href: "/kontak" },
];

/* ================= HELPERS ================= */
const isActive = (item, path) => {
  if (item.href === "/") return path === "/";
  return path === item.href || path.startsWith(item.href + "/");
};

const linkBase =
  "relative flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors hover:bg-blue-50 hover:text-primary";
const activeLine =
  "after:absolute after:inset-x-2.5 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-primary";


/* ================= DESKTOP ITEM ================= */
function DesktopItem({ item, path }) {
  const [openPath, setOpenPath] = useState(null);
  const [hoveredPath, setHoveredPath] = useState(null);
  const submenuId = useId();
  const containerRef = useRef(null);
  const toggleBtnRef = useRef(null);
  const submenuRef = useRef(null);

  const active = isActive(item, path);
  const cls = `${linkBase} ${active ? `${activeLine} text-primary` : "text-navy"}`;
  const open = openPath === path;
  const hovered = hoveredPath === path;
  const terbuka = open || hovered;

  useEffect(() => {
    if (!terbuka) return undefined;
    const handleOutside = (e) => {
      if (!containerRef.current?.contains(e.target)) {
        setOpenPath(null);
        setHoveredPath(null);
      }
    };
    document.addEventListener("pointerdown", handleOutside);
    return () => document.removeEventListener("pointerdown", handleOutside);
  }, [terbuka]);

  useEffect(() => {
    if (!terbuka) return undefined;
    const handleEscape = (e) => {
      if (e.defaultPrevented || e.key !== "Escape") return;
      e.preventDefault();
      setOpenPath(null);
      setHoveredPath(null);
      if (submenuRef.current?.contains(document.activeElement)) {
        toggleBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [terbuka]);

  if (!item.children) {
    return (
      <Link to={item.href} className={cls}>
        {item.label}
      </Link>
    );
  }

  const closeAll = () => {
    setOpenPath(null);
    setHoveredPath(null);
  };

  const handleBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setOpenPath(null);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative flex items-center"
      onMouseEnter={() => setHoveredPath(path)}
      onMouseLeave={() => setHoveredPath(null)}
      onBlur={handleBlur}
    >
      <Link to={item.href} onClick={closeAll} className={cls}>
        {item.label}
      </Link>

      <button
        ref={toggleBtnRef}
        type="button"
        aria-expanded={terbuka}
        aria-controls={submenuId}
        aria-label={`Submenu ${item.label}`}
        onClick={() => setOpenPath((p) => (p === path ? null : path))}
        className={`-ml-1 rounded-lg p-2 transition-colors hover:bg-blue-50 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${          active ? "text-primary" : "text-navy"
        }`}
      >
        <ChevronDownIcon
          className={`h-3.5 w-3.5 transition-transform duration-200 ${terbuka ? "rotate-180" : ""}`}
        />
      </button>

      <div
        id={submenuId}
        ref={submenuRef}
        inert={!terbuka}
        className={`absolute left-0 top-full z-50 w-64 pt-2 transition-all duration-200 ${
          terbuka ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"
        }`}
      >
        <div className="rounded-xl border border-line bg-white p-2 shadow-xl">
          {item.children.map((child) => (
            <Link
              key={child.href}
              to={child.href}
              onClick={closeAll}
              className="block rounded-lg px-3 py-2 text-[13px] text-navy hover:bg-blue-50 hover:text-primary"
            >
              {child.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================= MOBILE ITEM ================= */
function MobileItem({ item, path, onNavigate }) {
  const active = isActive(item, path);
  const base = "rounded-lg px-4 py-3 hover:bg-blue-50 " + (active ? "text-primary" : "");

  if (!item.children) {
    return (
      <Link to={item.href} onClick={onNavigate} className={`block ${base}`}>
        {item.label}
      </Link>
    );
  }

  return (
    <details className="group">
      <summary className={`flex cursor-pointer list-none items-center justify-between ${base}`}>
        {item.label}
        <ChevronDownIcon className="h-4 w-4 transition-transform group-open:rotate-180" />
      </summary>
      <div className="ml-4 flex flex-col border-l border-blue-100 pl-3">
        <Link to={item.href} onClick={onNavigate} className="px-4 py-2.5 text-slate-600 hover:text-primary">
          Semua layanan
        </Link>
        {item.children.map((child) => (
          <Link
            key={child.href}
            to={child.href}
            onClick={onNavigate}
            className="px-4 py-2.5 text-slate-600 hover:text-primary"
          >
            {child.label}
          </Link>
        ))}
      </div>
    </details>
  );
}

/* ================= NAVBAR ================= */
function Navbar() {
  const [open, setOpen] = useState(false);
  const mobileMenuId = useId();
  const menuButtonRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const { pathname: path } = useLocation();
  const { user, dispatch } = useApp();
  const navigate = useNavigate();
  const toast = useToast();
  const close = () => {
    if (mobileMenuRef.current?.contains(document.activeElement)) {
      const menuButton = menuButtonRef.current;
      if (menuButton?.getClientRects().length) menuButton.focus();
    }
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setOpen(false);
      const menuButton = menuButtonRef.current;
      if (menuButton?.getClientRects().length) menuButton.focus();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const logout = () => {
    close();
    keluarDiServer();            // harus sebelum LOGOUT, supaya token masih terkirim
    dispatch({ type: "LOGOUT" });
    toast.info("Anda telah keluar.");
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Bar atas: kembali ke website sekolah */}
      <div className="bg-navy">
        <div className="navbar-topbar-inner mx-auto flex max-w-[1440px] justify-end px-4 py-1.5 sm:px-6 lg:px-8">
          <a
            href={SITE.schoolWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-blue-100 hover:text-white"
          >
            Kembali ke Website Sekolah
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <nav aria-label="Navigasi utama" className="border-b border-line bg-white shadow-sm">
        <div className="navbar-main-inner mx-auto flex min-h-[72px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Logo + nama */}
          <Link to="/" onClick={close} className="flex min-w-0 items-center gap-3">
<LogoBar tinggi={36} ringkas className="flex shrink-0" />
            <span className="hidden h-9 w-px bg-line sm:block" />
            <div className="min-w-0 leading-tight">
              <Wordmark className="block truncate text-xl sm:text-2xl" />
              <p className="truncate text-[11px] text-slate-500 sm:text-xs">{SITE.school}</p>
            </div>
          </Link>

          {/* Menu desktop */}
          <div className="hidden items-center xl:flex">
            {MENU.map((item) => (
              <DesktopItem key={item.label} item={item} path={path} />
            ))}
          </div>

          {/* Kanan: akun + hamburger */}
          {/* Kanan: Ajukan Layanan + akun + hamburger */}
          <div className="flex shrink-0 items-center gap-2">
            {/* Ajukan Layanan: selalu terlihat. Di ponsel singkat ("Ajukan" + ikon), mulai sm teks penuh. */}
            {!user && (
              <Link
                to={ALAMAT_AJUKAN}
                aria-label="Ajukan Layanan"
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-primary-dark sm:px-4 sm:py-2.5 sm:text-sm"
              >
                <DocumentPlusIcon className="h-4 w-4 sm:hidden" aria-hidden="true" />
                <span className="sm:hidden">Ajukan</span>
                <span className="hidden sm:inline">Ajukan Layanan</span>
              </Link>
            )}

            {user ? (
              <>
                <Link
                  to="/akun"
                  className="hidden items-center gap-1.5 rounded-lg border border-primary px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-blue-50 lg:inline-flex"
                >
                  <UserCircleIcon className="h-5 w-5" />
                  Akun Saya
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="hidden rounded-lg border border-line px-3 py-2.5 text-sm font-semibold text-navy hover:bg-blue-50 lg:block"
                >
                  Keluar
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="hidden rounded-lg border border-primary px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-blue-50 lg:block"
              >
                Masuk
              </Link>
            )}

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(!open)}
              aria-label="Buka/tutup menu"
              aria-expanded={open}
              aria-controls={mobileMenuId}
              className="rounded-lg p-2 text-navy hover:bg-blue-50 xl:hidden"
            >
              {open ? <XMarkIcon className="h-7 w-7" /> : <Bars3Icon className="h-7 w-7" />}
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        <div
          ref={mobileMenuRef}
          id={mobileMenuId}
          inert={!open}
          className={`overflow-hidden border-t border-line bg-white transition-all duration-300 xl:hidden ${
            open ? "max-h-[calc(100vh-110px)] overflow-y-auto" : "max-h-0 border-t-0"
          }`}
        >
          <div className="flex flex-col gap-1 px-5 py-5 text-sm font-medium text-navy">
            {MENU.map((item) => (
              <MobileItem key={item.label} item={item} path={path} onNavigate={close} />
            ))}

            {/* Tindakan: Ajukan Layanan tepat di atas Masuk */}
            <div className="mt-3 flex flex-col gap-2">
              {!user && (
                <Link
                  to={ALAMAT_AJUKAN}
                  onClick={close}
                  className="rounded-lg bg-primary px-4 py-3 text-center font-semibold text-white hover:bg-primary-dark"
                >
                  Ajukan Layanan
                </Link>
              )}

              {user ? (
                <div className="grid grid-cols-2 gap-2 lg:hidden">
                  <Link
                    to="/akun"
                    onClick={close}
                    className="rounded-lg border border-primary px-4 py-3 text-center font-semibold text-primary hover:bg-blue-50"
                  >
                    Akun Saya
                  </Link>
                  <button
                    type="button"
                    onClick={logout}
                    className="rounded-lg border border-line px-4 py-3 font-semibold text-navy hover:bg-blue-50"
                  >
                    Keluar
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  onClick={close}
                  className="rounded-lg border border-primary px-4 py-3 text-center font-semibold text-primary hover:bg-blue-50 lg:hidden"
                >
                  Masuk
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* ORNAMEN GIGI BALANG DI BAWAH NAVBAR */}
      <div
        className="ornamen-navbar"
        style={{
          backgroundImage: `url("${gigiBalangAtas}")`,
        }}
        aria-hidden="true"
      />

    </header>
  );
}

export default Navbar;
