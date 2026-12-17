import type { Layer } from "./roles";

/** k: warna token. kw = kata kunci, str = string/atribut, type = nama tipe/fungsi, cm = komentar. */
export type Token = { t: string; k?: "kw" | "str" | "type" | "cm" };
export type Line = Token[];

const p = (t: string): Token => ({ t });
const kw = (t: string): Token => ({ t, k: "kw" });
const st = (t: string): Token => ({ t, k: "str" });
const ty = (t: string): Token => ({ t, k: "type" });
const cm = (t: string): Token => ({ t, k: "cm" });

// Contoh kode umum untuk latar, bukan kode asli e-Office.
export const CODE: Record<Layer, Line[]> = {
  ui: [
    [kw("export default function "), ty("Kartu"), p("({ judul, status }) {")],
    [p("  "), kw("return"), p(" (")],
    [p("    <"), ty("article"), p(" className="), st('"rounded-lg border p-4"'), p(">")],
    [p("      <"), ty("h3"), p(">{judul}</"), ty("h3"), p(">")],
    [p("      <"), ty("Badge"), p(" tone={status}>{status}</"), ty("Badge"), p(">")],
    [p("    </"), ty("article"), p(">")],
    [p("  );")],
    [p("}")],
    [],
    [kw("const"), p(" [data, setData] = "), ty("useState"), p("([]);")],
    [ty("useEffect"), p("(() => {")],
    [p("  "), ty("fetch"), p("("), st('"/api/tugas"'), p(")")],
    [p("    .then((r) => r."), ty("json"), p("())")],
    [p("    .then(setData);")],
    [p("}, []);")],
    [],
  ],
  server: [
    [kw("const"), p(" skema = z."), ty("object"), p("({")],
    [p("  judul: z."), ty("string"), p("()."), ty("min"), p("(3),")],
    [p("  tanggal: z."), ty("coerce"), p("."), ty("date"), p("(),")],
    [p("});")],
    [],
    [kw("export async function "), ty("POST"), p("(req: Request) {")],
    [p("  "), kw("const"), p(" body = skema."), ty("parse"), p("("), kw("await"), p(" req."), ty("json"), p("());")],
    [p("  "), kw("const"), p(" baru = "), kw("await"), p(" prisma.tugas."), ty("create"), p("({")],
    [p("    data: body,")],
    [p("  });")],
    [p("  "), kw("return"), p(" Response."), ty("json"), p("(baru, { status: 201 });")],
    [p("}")],
    [cm("// validasi dulu, simpan kemudian")],
    [],
  ],
  db: [
    [kw("model "), ty("Pegawai"), p(" {")],
    [p("  id        Int      "), st("@id @default(autoincrement())")],
    [p("  nama      String")],
    [p("  tugas     "), ty("Tugas"), p("[]")],
    [p("  dibuat    DateTime "), st("@default(now())")],
    [p("}")],
    [],
    [kw("model "), ty("Tugas"), p(" {")],
    [p("  id        Int      "), st("@id @default(autoincrement())")],
    [p("  judul     String")],
    [p("  tanggal   DateTime")],
    [p("  pegawaiId Int")],
    [p("}")],
    [],
  ],
};
