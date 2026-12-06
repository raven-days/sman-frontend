import { Children, Fragment, cloneElement, isValidElement, useId, useState } from "react";
import { ExclamationTriangleIcon, ArrowUpTrayIcon, XMarkIcon, DocumentIcon } from "@heroicons/react/24/outline";
import { JENIS_SURAT } from "../data/content";

const MAX_MB = 2;
const MAX_FILES = 5;
const MAX_TOTAL_MB = 10;
const OK_EXT = ["pdf", "jpg", "jpeg", "png"];
export const input =
  "h-12 w-full rounded-lg border border-line px-4 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:bg-surface";

function validateAttachments(files = []) {
  if (files.length > MAX_FILES) return `Maksimal ${MAX_FILES} file.`;

  let totalSize = 0;
  for (const item of files) {
    const name = item.file?.name || item.nama || "Lampiran";
    const ext = name.split(".").pop().toLowerCase();
    if (!OK_EXT.includes(ext)) return `${name}: jenis file harus PDF, JPG, JPEG, atau PNG.`;

    const size = item.file ? item.file.size : Number(item.ukuran_bytes);
    if (!Number.isFinite(size) || size < 0) return `${name}: ukuran file tidak dapat divalidasi.`;
    if (size > MAX_MB * 1024 * 1024) return `${name}: ukuran melebihi ${MAX_MB} MB.`;
    totalSize += size;
  }

  if (totalSize > MAX_TOTAL_MB * 1024 * 1024) {
    return `Total ukuran lampiran maksimal ${MAX_TOTAL_MB} MB.`;
  }
  return "";
}

export function validate(v, { attachmentsOnly = false } = {}) {
  const e = {};
  if (!attachmentsOnly) {
    if (!v.jenis) e.jenis = "Pilih jenis layanan.";
    if (!v.perihal || v.perihal.trim().length < 5) e.perihal = "Tuliskan perihal minimal 5 karakter.";
    if (!v.tanggal) e.tanggal = "Pilih tanggal dibutuhkan.";
  }
  const attachmentError = validateAttachments(v.lampiran);
  if (attachmentError) e.lampiran = attachmentError;
  return e;
}

function mergeIds(...values) {
  return [...new Set(values.flatMap((value) => (value ? value.split(/\s+/) : [])))].join(" ");
}

function applyFieldProps(children, fieldProps) {
  return Children.map(children, (child) => {
    if (!isValidElement(child)) return child;
    if (child.type === Fragment) {
      return cloneElement(child, {}, applyFieldProps(child.props.children, fieldProps));
    }

    if (typeof child.type === "string") {
      if (["input", "select", "textarea"].includes(child.type)) {
        return cloneElement(child, {
          required: fieldProps.required ?? child.props.required,
          "aria-invalid": fieldProps["aria-invalid"] ?? child.props["aria-invalid"],
          "aria-describedby": mergeIds(child.props["aria-describedby"], fieldProps["aria-describedby"]) || undefined,
        });
      }
      return cloneElement(child, {}, applyFieldProps(child.props.children, fieldProps));
    }

    return cloneElement(child, { fieldProps });
  });
}

export function Field({ id, label, required, hint, error, note, group = false, children }) {
  const generatedId = useId();
  const errorId = `${generatedId}-error`;
  const hintId = `${generatedId}-hint`;
  const describedBy = mergeIds(error && errorId, hint && hintId) || undefined;
  const fieldProps = {
    required: required || undefined,
    "aria-invalid": error ? "true" : undefined,
    "aria-describedby": describedBy,
  };
  const fieldLabel = group ? (
    <legend className="mb-1.5 block text-sm font-semibold text-navy">
      {label}
        {required && (
          <span className="ml-1 whitespace-nowrap">
            <span aria-hidden="true" className="text-red-600">*</span>
            <span className="ml-1 text-xs font-medium text-red-600">wajib</span>
          </span>
        )}
    </legend>
  ) : (
    <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">
      {label}
      {required && (
        <span className="ml-1 whitespace-nowrap">
          <span aria-hidden="true" className="text-red-600">*</span>
          <span className="ml-1 text-xs font-medium text-red-600">wajib</span>
        </span>
      )}
    </label>
  );
  const controls = applyFieldProps(children, fieldProps);

  return (
    <div className={note ? "rounded-xl border border-orange-300 bg-orange-50/60 p-4" : ""}>
      {group ? (
        <fieldset className="m-0 min-w-0 border-0 p-0">
          {fieldLabel}
          {controls}
        </fieldset>
      ) : (
        <>
          {fieldLabel}
          {controls}
        </>
      )}
      {hint && <p id={hintId} className="mt-1 text-xs text-slate-500">{hint}</p>}
      {error && (
        <p id={errorId} role="alert" className="mt-1 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
      {note && (
        <p className="mt-2 flex gap-2 text-sm text-orange-800">
          <ExclamationTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            <b>Catatan petugas:</b> {note}
          </span>
        </p>
      )}
    </div>
  );
}

export function Upload({ files, onChange, fieldProps = {} }) {
  const [problems, setProblems] = useState([]);
  const problemId = useId();
  const problemIds = problems.map((_, i) => `${problemId}-${i}`);
  const describedBy = mergeIds(fieldProps["aria-describedby"], ...problemIds) || undefined;
  const invalid = fieldProps["aria-invalid"] || (problems.length ? "true" : undefined);

  const add = (list) => {
    const ok = [];
    const bad = [];
    for (const f of Array.from(list)) {
      if (files.some((x) => x.nama === f.name) || ok.some((x) => x.nama === f.name)) continue;
      const item = { nama: f.name, file: f };
      const problem = validateAttachments([...files, ...ok, item]);
      if (problem) bad.push(problem);
      else ok.push(item);
    }
    setProblems(bad);
    if (ok.length) onChange([...files, ...ok]);
  };

  return (
    <div>
      <label
        htmlFor="lampiran"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          add(e.dataTransfer.files);
        }}
        className="flex cursor-pointer flex-col items-center gap-1 rounded-xl border-2 border-dashed border-line bg-surface px-4 py-6 text-center text-sm text-slate-600 hover:border-primary hover:bg-blue-50"
      >
        <ArrowUpTrayIcon className="h-6 w-6 text-primary" />
        <span className="font-semibold text-navy">Klik untuk memilih file atau seret ke sini</span>
        <span className="text-xs">PDF, JPG, JPEG, atau PNG, maksimal {MAX_FILES} file, {MAX_MB} MB per file, total {MAX_TOTAL_MB} MB</span>
        <input
          id="lampiran"
          type="file"
          multiple
          accept=".pdf,.jpg,.jpeg,.png"
          className="sr-only"
          aria-required={fieldProps.required ? "true" : undefined}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          onChange={(e) => {
            add(e.target.files);
            e.target.value = "";
          }}
        />
      </label>
      {problems.map((p, i) => (
        <p key={problemIds[i]} id={problemIds[i]} role="alert" className="mt-1 text-xs font-medium text-red-600">
          {p}
        </p>
      ))}
      {files.length > 0 && (
        <ul className="mt-3 space-y-2">
          {files.map((n) => (
            <li key={n.id ?? n.nama} className="flex items-center justify-between rounded-lg border border-line bg-white px-3 py-2 text-sm">
              <span className="flex items-center gap-2 text-slate-700">
                <DocumentIcon className="h-4 w-4 text-primary" /> {n.nama}
              </span>
              <button
                type="button"
                aria-label={`Hapus ${n.nama}`}
                onClick={() => onChange(files.filter((x) => x !== n))}
                className="-mr-1.5 rounded-lg p-1.5 text-slate-500 hover:text-red-600"
              >
                <XMarkIcon className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function RequestForm({ values, onChange, errors = {}, notes = {}, showJenis = false }) {
  return (
    <div className="space-y-5">
      {showJenis && (
        <Field id="jenis" label="Jenis layanan" required error={errors.jenis} note={notes.jenis}>
          <select id="jenis" value={values.jenis} onChange={(e) => onChange({ jenis: e.target.value })} className={input}>
            <option value="">Pilih jenis layanan</option>
            {JENIS_SURAT.map((j) => (
              <option key={j}>{j}</option>
            ))}
          </select>
        </Field>
      )}

      <Field id="perihal" label="Perihal / keperluan" required error={errors.perihal} note={notes.perihal}
        hint="Jelaskan untuk keperluan apa layanan ini diajukan.">
        <input id="perihal" value={values.perihal} onChange={(e) => onChange({ perihal: e.target.value })}
          placeholder="Contoh: surat keterangan untuk keperluan beasiswa" className={input} />
      </Field>

      <Field id="tanggal" label="Tanggal dibutuhkan" required error={errors.tanggal} note={notes.tanggal}>
        <input id="tanggal" type="date" value={values.tanggal} onChange={(e) => onChange({ tanggal: e.target.value })} className={input} />
      </Field>

      <Field id="keterangan" label="Keterangan tambahan" note={notes.keterangan}>
        <textarea id="keterangan" rows={3} value={values.keterangan} onChange={(e) => onChange({ keterangan: e.target.value })}
          className="w-full rounded-lg border border-line px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" />
      </Field>

      <Field id="lampiran" label="Lampiran" note={notes.lampiran}>
        <Upload files={values.lampiran} onChange={(lampiran) => onChange({ lampiran })} />
      </Field>
    </div>
  );
}
