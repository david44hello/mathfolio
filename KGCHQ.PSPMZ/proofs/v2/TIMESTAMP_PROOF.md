# Cryptographic Timestamp Proof — paper_micromagnetic_dynamics_law (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_micromagnetic_dynamics_law (v2)`
- **Proof Package Generated:** `2026-12-27 23:55:38 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `cafa3edb4e224ad612bbe06e4d69223238e8ba48dffccde5ac769cc699ef2f7a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 23:55:32 UTC** (signed by DigiCert, serial `0x61B36415AE4A2E8A190DF2298C21E8C9`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 23:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `micromagnetic_dynamics_law_v2.pdf` | 1,034,575 | `5aa0ab49c3a37a0572174a63ea8f5a1396361a6413add35ff4ea3037c8ec6f0c` |
| `micromagnetic_dynamics_law_v2.tex` | 192,825 | `c80dff7db16441171f5059cb864673c1d548e065febb26dfc44dd233fea778ec` |
| `micromagnetic_dynamics_law_v2_source.zip` | 225,881 | `2726941e35fdb5d0c10db652a34e7c2a6cb4c3bb5e50454e0eec9fb85cca19cb` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `cafa3edb4e224ad612bbe06e4d69223238e8ba48dffccde5ac769cc699ef2f7a`) at **`2026-12-27 23:55:32 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `micromagnetic_dynamics_law_v2.pdf.tsr` certifies `micromagnetic_dynamics_law_v2.pdf` (SHA-256 `5aa0ab49c3a37a0572174a63ea8f5a1396361a6413add35ff4ea3037c8ec6f0c`) at **`2026-12-27 23:55:32 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `cafa3edb4e224ad612bbe06e4d69223238e8ba48dffccde5ac769cc699ef2f7a`) — **Pending Bitcoin confirmation — submitted 2026-12-27 23:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `micromagnetic_dynamics_law_v2.pdf.ots` certifies `micromagnetic_dynamics_law_v2.pdf` (SHA-256 `5aa0ab49c3a37a0572174a63ea8f5a1396361a6413add35ff4ea3037c8ec6f0c`) — **Pending Bitcoin confirmation — submitted 2026-12-27 23:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25700618
- **GitHub:** https://github.com/david44hello/paper_micromagnetic_dynamics_law/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25700618`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_micromagnetic_dynamics_law/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_micromagnetic_dynamics_law`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_micromagnetic_dynamics_law (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `micromagnetic_dynamics_law_v2.pdf` and `micromagnetic_dynamics_law_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
