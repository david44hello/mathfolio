# Cryptographic Timestamp Proof — paper_ellipsoids_beat_ball_eigenvalue_sums (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_ellipsoids_beat_ball_eigenvalue_sums (v2)`
- **Proof Package Generated:** `2026-12-26 20:18:35 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `0e41066943722109e6c344036998a4176ee28e826d7a4084bc76e85afbd820fc`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 20:18:34 UTC** (signed by DigiCert, serial `0x512D8AD023154B7064CFF66E7111166F`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 20:18 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `ellipsoids_beat_ball_eigenvalue_sums_v2.pdf` | 504,119 | `0c61b3f4b8ea09d1e7558859074330f7e20f5ab110d2ffb2974191afbd727053` |
| `ellipsoids_beat_ball_eigenvalue_sums_v2.tex` | 94,791 | `7439e3871d654cb7d69b73ef3b30e86336064665e5b5d074040c6ea20a3aee60` |
| `ellipsoids_beat_ball_eigenvalue_sums_v2_source.zip` | 34,143 | `cda59564dc8baca3a95903eb4a4b4bf26d2c39c89a698a6c8ae296f4cdb42542` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `0e41066943722109e6c344036998a4176ee28e826d7a4084bc76e85afbd820fc`) at **`2026-12-26 20:18:34 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `ellipsoids_beat_ball_eigenvalue_sums_v2.pdf.tsr` certifies `ellipsoids_beat_ball_eigenvalue_sums_v2.pdf` (SHA-256 `0c61b3f4b8ea09d1e7558859074330f7e20f5ab110d2ffb2974191afbd727053`) at **`2026-12-26 20:18:34 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `0e41066943722109e6c344036998a4176ee28e826d7a4084bc76e85afbd820fc`) — **Pending Bitcoin confirmation — submitted 2026-12-26 20:18 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `ellipsoids_beat_ball_eigenvalue_sums_v2.pdf.ots` certifies `ellipsoids_beat_ball_eigenvalue_sums_v2.pdf` (SHA-256 `0c61b3f4b8ea09d1e7558859074330f7e20f5ab110d2ffb2974191afbd727053`) — **Pending Bitcoin confirmation — submitted 2026-12-26 20:18 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25666509
- **GitHub:** https://github.com/david44hello/paper_ellipsoids_beat_ball_eigenvalue_sums/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25666509`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_ellipsoids_beat_ball_eigenvalue_sums/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_ellipsoids_beat_ball_eigenvalue_sums`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_ellipsoids_beat_ball_eigenvalue_sums (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `ellipsoids_beat_ball_eigenvalue_sums_v2.pdf` and `ellipsoids_beat_ball_eigenvalue_sums_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
