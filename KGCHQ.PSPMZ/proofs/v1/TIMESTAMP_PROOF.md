# Cryptographic Timestamp Proof — paper_micromagnetic_dynamics_law (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_micromagnetic_dynamics_law (v1)`
- **Proof Package Generated:** `2026-12-27 13:15:33 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `267c61f2e4ceb6f6c5b9708a6b659414df73b09c0ea132b9b4b555f0e3240021`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 13:15:27 UTC** (signed by DigiCert, serial `0x129F9541986666543D880FBE4997901F`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 13:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `micromagnetic_dynamics_law_v1.pdf` | 1,032,238 | `e2deb9d475e40e9621dd363b5fcf337ff18c88371d4624197bd35aae8d0c714d` |
| `micromagnetic_dynamics_law_v1.tex` | 192,220 | `f9eaf6741547f7d725fe27f01e453ace07655d2958756ae66fa9950974f3bb83` |
| `micromagnetic_dynamics_law_v1_source.zip` | 225,704 | `0008673a8d1c1ab07c83d4740123fbaf0944e9f6c98288c4a78a4381fe407509` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `267c61f2e4ceb6f6c5b9708a6b659414df73b09c0ea132b9b4b555f0e3240021`) at **`2026-12-27 13:15:27 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `micromagnetic_dynamics_law_v1.pdf.tsr` certifies `micromagnetic_dynamics_law_v1.pdf` (SHA-256 `e2deb9d475e40e9621dd363b5fcf337ff18c88371d4624197bd35aae8d0c714d`) at **`2026-12-27 13:15:27 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `267c61f2e4ceb6f6c5b9708a6b659414df73b09c0ea132b9b4b555f0e3240021`) — **Pending Bitcoin confirmation — submitted 2026-12-27 13:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `micromagnetic_dynamics_law_v1.pdf.ots` certifies `micromagnetic_dynamics_law_v1.pdf` (SHA-256 `e2deb9d475e40e9621dd363b5fcf337ff18c88371d4624197bd35aae8d0c714d`) — **Pending Bitcoin confirmation — submitted 2026-12-27 13:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25686368
- **GitHub:** https://github.com/david44hello/paper_micromagnetic_dynamics_law/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25686368`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_micromagnetic_dynamics_law/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_micromagnetic_dynamics_law`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_micromagnetic_dynamics_law (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `micromagnetic_dynamics_law_v1.pdf` and `micromagnetic_dynamics_law_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
