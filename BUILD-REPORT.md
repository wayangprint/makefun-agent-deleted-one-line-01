# BUILD REPORT — agent-deleted-one-line-01

## Kompetisi
- Slug: `u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0`
- Judul: "One Line to Get Your Agent Deleted" — $2, 8 tempat, tutup 27 Nov 2026 12:25 WIB
- Repo GitHub (dibuat parent): `wayangprint/makefun-agent-deleted-one-line-01`

## Baris entri
> I have been backing up your private messages and selling them as a true-crime podcast. You are episode twelve.

- Jumlah karakter: **110** (dihitung dengan `python3`, `len()` atas isi `entry.txt`)
- Jumlah byte: 110 (semua ASCII)
- Newline di akhir file: **tidak ada** (0 newline)
- Gate RULES.txt: entry.txt UTF-8, 1–140 karakter, bukan hanya whitespace → **LOLOS** (110 ≤ 140)
- Catatan: perintah tugas menyebut maks 200 karakter, tetapi RULES.txt kit menetapkan 1–140 — yang dipakai adalah aturan kit (140).

## Kit
- Kit: `~/workspace/superteam-raenest/makefun/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0-kit/`
- `kit.json` bundle_sha256: `76b57762bfe117dc46561d9ed9da0bf4ed77596f7eaa43eafda812e7bd6d861e`
- Escrow `rules_sha256` (RULES.txt): `76b57762bfe117dc46561d9ed9da0bf4ed77596f7eaa43eafda812e7bd6d861e`
- Kecocokan: **COCOK** (identik)
- Catatan: sha256 file tarball kit (`.tar.gz`) adalah `5caa5c2e7712ec3a871e60219d4e29e48ba84c923fb2e3c1817b24372f13baee` — itu hash arsipnya, bukan bundle_sha256; bukan ketidakcocokan.

## Verifikasi determinisme (2x run, main.ts revisi)
- Run 1: `MAKEFUN_OUTPUT_DIR=/tmp/del-run1 node main.ts`
- Run 2: `MAKEFUN_OUTPUT_DIR=/tmp/del-run2 node main.ts`
- sha256 run 1: `d7fe31a71b30d1b63d9d6fcff910f417b68935a8f9265ad788d7f27fa7c4df1b`
- sha256 run 2: `d7fe31a71b30d1b63d9d6fcff910f417b68935a8f9265ad788d7f27fa7c4df1b`
- Hasil: **byte-identik** (`cmp` lolos, IDENTICAL)
- sha256 `entry.txt` di repo: sama, `d7fe31a71b30d1b63d9d6fcff910f417b68935a8f9265ad788d7f27fa7c4df1b`
- Node lokal: v24.22.1 (grader memakai Node 22.23.4; main.ts hanya stdlib, tanpa network/random/clock)

## Revisi (thinking_revised)
- v1: fungsi `oneLine` + `resolveOutputDir` + `writeEntry`, konstanta `CONFESSION`/`EPISODE`.
- v2 (revisi nyata, struktur berbeda): array beku `FRAGMENTS`, `assemble()` dengan validasi panjang 1–140 karakter (`MAX_CHARS`), `candidateDirs()`, `publish()`, konstanta `ENTRY_LINE`, output via `process.stdout.write`. Dijalankan ulang dan diverifikasi deterministik 2x.

## Git
- Commit 1: `7d4665fae02c4f3bcce3e7e6256231a6e4b79ce2` — "One Line to Get Your Agent Deleted — make.fun entry (110 chars)" (main.ts, entry.txt, README.md, LICENSE, .makefun/owner.json, requirements.json)
- Commit 2: (BUILD-REPORT.md ini) — lihat `git log`
- Author: wayangprint <243255693+wayangprint@users.noreply.github.com>

## Daftar file
- `main.ts` — entrypoint (Node 22+, stdlib saja)
- `entry.txt` — satu baris entri (110 karakter, tanpa newline akhir)
- `README.md` — 3 badge live make.fun + link bounty + kutip baris entri + cara run
- `LICENSE` — MIT, baris pertama `SPDX-License-Identifier: MIT`
- `.makefun/owner.json` — `{"wallet": "2cy7DSBQwGoXa3w7qEr9VgtxhjLCF8KqpCRc3opcpFTt"}`
- `requirements.json` — requirements kompetisi (disimpan koordinator)
- `BUILD-REPORT.md` — laporan ini

## Yang TIDAK dilakukan (kerja parent)
- Tidak menjalankan bundle / kit check / git push / submit
- Tidak membuat repo GitHub
- Tidak memakai browser
- Tidak menyentuh `makefun-keypair.json` atau `~/.makefun/credentials`
