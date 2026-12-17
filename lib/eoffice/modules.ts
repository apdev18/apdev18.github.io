export type EofficeModule = { name: string; desc: string };

export const MODULES: EofficeModule[] = [
  { name: "Beranda", desc: "Grafik realisasi perjalanan dinas dan lembur." },
  { name: "To Do List", desc: "Daftar tugas harian pegawai." },
  { name: "Postingan", desc: "Pengumuman internal kantor." },
  { name: "All Tools Kerjaan", desc: "Kumpulan tautan alat kerja." },
  { name: "Buku Tamu", desc: "Tamu mengisi lewat kode QR." },
  { name: "Surat Tugas", desc: "Surat tugas jadi dokumen resmi siap cetak." },
  { name: "SPK Lembur", desc: "Surat perintah kerja lembur." },
  { name: "Kendaraan Dinas", desc: "Peminjaman kendaraan dinas." },
  { name: "Bendahara", desc: "Pencairan ST & SPD, pencairan lembur, realisasi." },
  { name: "Layanan Pengaduan", desc: "Pengaduan masuk dan tindak lanjutnya." },
  { name: "Izin Keluar", desc: "Izin keluar kantor pada jam kerja." },
  { name: "Penggunaan Laptop", desc: "Pencatatan pemakaian laptop kantor." },
  { name: "Cuti PPNPN", desc: "Pengajuan cuti pegawai PPNPN." },
  { name: "ATK", desc: "Permintaan alat tulis kantor." },
  { name: "Absensi PPNPN", desc: "Kehadiran pegawai PPNPN." },
  { name: "Aset Laptop", desc: "Data aset laptop." },
  { name: "Data Kendaraan", desc: "Data kendaraan dinas." },
  { name: "Identifikasi BMN", desc: "Identifikasi barang milik negara." },
  { name: "Surat Sekretariatan", desc: "Administrasi surat sekretariat." },
  { name: "Panduan", desc: "Panduan pemakaian aplikasi." },
  { name: "Kelola Pegawai", desc: "Pegawai, hak akses, impor Excel." },
];

export const TECH = [
  "Next.js (App Router)",
  "React",
  "TypeScript",
  "Prisma",
  "MySQL/MariaDB",
  "Tailwind CSS",
  "zod",
  "pdfkit/docx",
  "Google Sheets (Apps Script)",
];
