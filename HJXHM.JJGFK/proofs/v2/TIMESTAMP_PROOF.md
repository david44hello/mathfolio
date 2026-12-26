# Cryptographic Timestamp Proof — paper_3d_pipe_poiseuille_stability (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_3d_pipe_poiseuille_stability (v2)`
- **Proof Package Generated:** `2026-12-26 18:01:00 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `94b21b94d5868d075b1f95fd9a8be06dd4eac7173a4f647fc3522516fdb4d97e`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 18:00:54 UTC** (signed by DigiCert, serial `0xE8382175DEDEF4DF0BE3CAB1C1069048`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 18:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `3d_pipe_poiseuille_stability_v2.pdf` | 877,305 | `8d3afaa534a1dcf7c125b70c7fe2e166424c067193a41a6a4736e3f2c74b5dff` |
| `3d_pipe_poiseuille_stability_v2.tex` | 202,039 | `c965f2e6dcaa6e9793232d5a6c0ef85ed6a2433352a204f6f1c13d7bb879930c` |
| `3d_pipe_poiseuille_stability_v2_source.zip` | 205,905 | `7cb6c2aa0e253920b0eb3d230df22aa593643db0d8a758c40a915bfab4015bd7` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `94b21b94d5868d075b1f95fd9a8be06dd4eac7173a4f647fc3522516fdb4d97e`) at **`2026-12-26 18:00:54 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `3d_pipe_poiseuille_stability_v2.pdf.tsr` certifies `3d_pipe_poiseuille_stability_v2.pdf` (SHA-256 `8d3afaa534a1dcf7c125b70c7fe2e166424c067193a41a6a4736e3f2c74b5dff`) at **`2026-12-26 18:00:54 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `94b21b94d5868d075b1f95fd9a8be06dd4eac7173a4f647fc3522516fdb4d97e`) — **Pending Bitcoin confirmation — submitted 2026-12-26 18:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `3d_pipe_poiseuille_stability_v2.pdf.ots` certifies `3d_pipe_poiseuille_stability_v2.pdf` (SHA-256 `8d3afaa534a1dcf7c125b70c7fe2e166424c067193a41a6a4736e3f2c74b5dff`) — **Pending Bitcoin confirmation — submitted 2026-12-26 18:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25664026
- **GitHub:** https://github.com/david44hello/paper_3d_pipe_poiseuille_stability/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25664026`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_3d_pipe_poiseuille_stability/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_3d_pipe_poiseuille_stability`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_3d_pipe_poiseuille_stability (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `3d_pipe_poiseuille_stability_v2.pdf` and `3d_pipe_poiseuille_stability_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
