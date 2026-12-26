# Cryptographic Timestamp Proof — paper_polya_finite_perimeter (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_polya_finite_perimeter (v1)`
- **Proof Package Generated:** `2026-12-26 16:20:28 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `20db0c147c08cfb03fb04c42ed8bbc02dff7f349a36089d8a8298c224a928015`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 16:20:22 UTC** (signed by DigiCert, serial `0x02441E9C2806EC4145DD424DBC73D9EE`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 16:20 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `polya_finite_perimeter_v1.pdf` | 562,445 | `41162c4dcb6e7707f65956264305d4752325b5d0c1c5694bf84d15fc04cce05e` |
| `polya_finite_perimeter_v1.tex` | 121,288 | `34601741b09a5ea6397798145e8af32f0c4da4e4f6e716f24ad5b1c591c971ca` |
| `polya_finite_perimeter_v1_source.zip` | 42,863 | `460791b655783f2d51df6893413ee9a8c32c60c71e77c0db5f7d19e2f9b9ce29` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `20db0c147c08cfb03fb04c42ed8bbc02dff7f349a36089d8a8298c224a928015`) at **`2026-12-26 16:20:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `polya_finite_perimeter_v1.pdf.tsr` certifies `polya_finite_perimeter_v1.pdf` (SHA-256 `41162c4dcb6e7707f65956264305d4752325b5d0c1c5694bf84d15fc04cce05e`) at **`2026-12-26 16:20:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `20db0c147c08cfb03fb04c42ed8bbc02dff7f349a36089d8a8298c224a928015`) — **Pending Bitcoin confirmation — submitted 2026-12-26 16:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `polya_finite_perimeter_v1.pdf.ots` certifies `polya_finite_perimeter_v1.pdf` (SHA-256 `41162c4dcb6e7707f65956264305d4752325b5d0c1c5694bf84d15fc04cce05e`) — **Pending Bitcoin confirmation — submitted 2026-12-26 16:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25661215
- **GitHub:** https://github.com/david44hello/paper_polya_finite_perimeter/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25661215`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_polya_finite_perimeter/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_polya_finite_perimeter`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_polya_finite_perimeter (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `polya_finite_perimeter_v1.pdf` and `polya_finite_perimeter_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
