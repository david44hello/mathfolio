# Cryptographic Timestamp Proof — paper_maxwell_cavity_laws (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_maxwell_cavity_laws (v1)`
- **Proof Package Generated:** `2026-12-29 21:35:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `b5955564332decd08bd523c2e271ac08d860868a98e160e01d4720e78d9f61b8`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 21:35:10 UTC** (signed by DigiCert, serial `0x191104541C640C30D27AFD4F77BD3879`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 21:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `maxwell_cavity_laws_v1.pdf` | 935,073 | `077c8d6f8fbbfed5ab2863b8eac08378bd438a47502ae06d6b3c1d260591c6eb` |
| `maxwell_cavity_laws_v1.tex` | 186,960 | `bc08b22d1c666b6865c8525f3c00c8161bc72af698c2d605e5745a21e120a68e` |
| `maxwell_cavity_laws_v1_source.zip` | 246,058 | `590dda894ae6a8f570506b8475801070ebfc8e22b47dc7a1d322e9f9816d8a12` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `b5955564332decd08bd523c2e271ac08d860868a98e160e01d4720e78d9f61b8`) at **`2026-12-29 21:35:10 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `maxwell_cavity_laws_v1.pdf.tsr` certifies `maxwell_cavity_laws_v1.pdf` (SHA-256 `077c8d6f8fbbfed5ab2863b8eac08378bd438a47502ae06d6b3c1d260591c6eb`) at **`2026-12-29 21:35:10 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `b5955564332decd08bd523c2e271ac08d860868a98e160e01d4720e78d9f61b8`) — **Pending Bitcoin confirmation — submitted 2026-12-29 21:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `maxwell_cavity_laws_v1.pdf.ots` certifies `maxwell_cavity_laws_v1.pdf` (SHA-256 `077c8d6f8fbbfed5ab2863b8eac08378bd438a47502ae06d6b3c1d260591c6eb`) — **Pending Bitcoin confirmation — submitted 2026-12-29 21:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25769414
- **GitHub:** https://github.com/david44hello/paper_maxwell_cavity_laws/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25769414`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_maxwell_cavity_laws/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_maxwell_cavity_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_maxwell_cavity_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `maxwell_cavity_laws_v1.pdf` and `maxwell_cavity_laws_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
