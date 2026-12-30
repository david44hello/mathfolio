# Cryptographic Timestamp Proof — paper_nested_vortices_unbounded_speed (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_nested_vortices_unbounded_speed (v2)`
- **Proof Package Generated:** `2026-12-30 12:05:16 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `5db25ebca50f0b8d0c3e3134878961c5edd53e224ee0269cb16c4bfd400d4908`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 12:05:10 UTC** (signed by DigiCert, serial `0x635113CA9AD45DC6540DF79FD69C1475`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 12:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `nested_vortices_unbounded_speed_v2.pdf` | 1,293,118 | `1e8db6c39da3179edb2028202db4ff971cc734c5db154cab721b31a9aeffea09` |
| `nested_vortices_unbounded_speed_v2.tex` | 105,368 | `dec9cb512f63893ad80d3881b8a58f1e6d24634879ece68a0e4c8b0971a5983c` |
| `nested_vortices_unbounded_speed_v2_source.zip` | 2,101,772 | `620cd77e5ebc9a12397e7dac9bbb60c7b6e9004b827b9d2083d13e8ff85c73bc` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `5db25ebca50f0b8d0c3e3134878961c5edd53e224ee0269cb16c4bfd400d4908`) at **`2026-12-30 12:05:10 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `nested_vortices_unbounded_speed_v2.pdf.tsr` certifies `nested_vortices_unbounded_speed_v2.pdf` (SHA-256 `1e8db6c39da3179edb2028202db4ff971cc734c5db154cab721b31a9aeffea09`) at **`2026-12-30 12:05:10 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `5db25ebca50f0b8d0c3e3134878961c5edd53e224ee0269cb16c4bfd400d4908`) — **Pending Bitcoin confirmation — submitted 2026-12-30 12:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `nested_vortices_unbounded_speed_v2.pdf.ots` certifies `nested_vortices_unbounded_speed_v2.pdf` (SHA-256 `1e8db6c39da3179edb2028202db4ff971cc734c5db154cab721b31a9aeffea09`) — **Pending Bitcoin confirmation — submitted 2026-12-30 12:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25790352
- **GitHub:** https://github.com/david44hello/paper_nested_vortices_unbounded_speed/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25790352`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_nested_vortices_unbounded_speed/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_nested_vortices_unbounded_speed`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_nested_vortices_unbounded_speed (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `nested_vortices_unbounded_speed_v2.pdf` and `nested_vortices_unbounded_speed_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
