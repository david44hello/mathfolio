# Cryptographic Timestamp Proof — paper_strong-repulsion-phase-separation-hubbard-model (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_strong-repulsion-phase-separation-hubbard-model (v3)`
- **Proof Package Generated:** `2026-12-29 22:50:11 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `bccd0bc9d71adb564de867e384973c94d01738c6a0b794d26261a76d92643898`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 22:50:10 UTC** (signed by DigiCert, serial `0xD083B775AB2F3D432E5F0613009CFBF1`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 22:50 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `strong_repulsion_hubbard_model_v3.pdf` | 782,616 | `e4791ec891417abb911f80b55fbcaf71b32cb8553304e6aea919cab81d0fe311` |
| `strong_repulsion_hubbard_model_v3.tex` | 97,408 | `706c17999580769aca8ba1a6b904f1f6c44c5ad3f506e50fc4f8dda7f45f7943` |
| `strong_repulsion_hubbard_model_v3_source.zip` | 226,379 | `4c0880bd642cf6cfdc5711be3eaff0509df29a098df7c76b4cff7ddb35f435ba` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `bccd0bc9d71adb564de867e384973c94d01738c6a0b794d26261a76d92643898`) at **`2026-12-29 22:50:10 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `strong_repulsion_hubbard_model_v3.pdf.tsr` certifies `strong_repulsion_hubbard_model_v3.pdf` (SHA-256 `e4791ec891417abb911f80b55fbcaf71b32cb8553304e6aea919cab81d0fe311`) at **`2026-12-29 22:50:10 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `bccd0bc9d71adb564de867e384973c94d01738c6a0b794d26261a76d92643898`) — **Pending Bitcoin confirmation — submitted 2026-12-29 22:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `strong_repulsion_hubbard_model_v3.pdf.ots` certifies `strong_repulsion_hubbard_model_v3.pdf` (SHA-256 `e4791ec891417abb911f80b55fbcaf71b32cb8553304e6aea919cab81d0fe311`) — **Pending Bitcoin confirmation — submitted 2026-12-29 22:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25770255
- **GitHub:** https://github.com/david44hello/paper_strong-repulsion-phase-separation-hubbard-model/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25770255`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_strong-repulsion-phase-separation-hubbard-model/tree/v3`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_strong-repulsion-phase-separation-hubbard-model`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_strong-repulsion-phase-separation-hubbard-model (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `strong_repulsion_hubbard_model_v3.pdf` and `strong_repulsion_hubbard_model_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
