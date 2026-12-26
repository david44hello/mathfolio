# Cryptographic Timestamp Proof — paper_van_der_waals_finite_range (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_van_der_waals_finite_range (v2)`
- **Proof Package Generated:** `2026-12-26 15:11:51 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `9c6056fc70107ce64748813531246a236c470737515d41dae6be74ac23e03f30`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 15:11:45 UTC** (signed by DigiCert, serial `0x2C7643D9B81067DA56D2B9A0EB036E4A`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 15:11 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `van_der_waals_transition_finite_range_v2.pdf` | 478,485 | `5eccd5c759d57f0081c90bfcd0dc1a901dcefb031c84ca7ed6a6558fa62d764d` |
| `van_der_waals_transition_finite_range_v2.tex` | 71,284 | `864cca68f9260155640807518c8fb46a171de66ba644e94d62dde063ebc96a04` |
| `van_der_waals_transition_finite_range_v2_source.zip` | 23,158 | `e2a2c01d03409454d3de748298eac0c0cb0c063f0d6aa02058e5f0c703d49e54` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `9c6056fc70107ce64748813531246a236c470737515d41dae6be74ac23e03f30`) at **`2026-12-26 15:11:45 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `van_der_waals_transition_finite_range_v2.pdf.tsr` certifies `van_der_waals_transition_finite_range_v2.pdf` (SHA-256 `5eccd5c759d57f0081c90bfcd0dc1a901dcefb031c84ca7ed6a6558fa62d764d`) at **`2026-12-26 15:11:45 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `9c6056fc70107ce64748813531246a236c470737515d41dae6be74ac23e03f30`) — **Pending Bitcoin confirmation — submitted 2026-12-26 15:11 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `van_der_waals_transition_finite_range_v2.pdf.ots` certifies `van_der_waals_transition_finite_range_v2.pdf` (SHA-256 `5eccd5c759d57f0081c90bfcd0dc1a901dcefb031c84ca7ed6a6558fa62d764d`) — **Pending Bitcoin confirmation — submitted 2026-12-26 15:11 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25659803
- **GitHub:** https://github.com/david44hello/paper_van_der_waals_finite_range/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25659803`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_van_der_waals_finite_range/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_van_der_waals_finite_range`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_van_der_waals_finite_range (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `van_der_waals_transition_finite_range_v2.pdf` and `van_der_waals_transition_finite_range_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
