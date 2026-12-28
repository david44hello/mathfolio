# Cryptographic Timestamp Proof — paper_strong-repulsion-phase-separation-hubbard-model (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_strong-repulsion-phase-separation-hubbard-model (v2)`
- **Proof Package Generated:** `2026-12-28 13:45:23 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `7b4622fb3413f17cb105be50a9a834fb79a29900a9ca13ebe5437ddaade8a725`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 13:45:17 UTC** (signed by DigiCert, serial `0xFC918FAA7689E5CB2C3B129A734C7DB1`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 13:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `strong_repulsion_hubbard_model_v2.pdf` | 472,879 | `593b32fdce6a445f4fc8056bd7d0bfc6e884bc541ac14314dfe22d3c742cad0e` |
| `strong_repulsion_hubbard_model_v2.tex` | 63,591 | `702bb26f88cd2480a51206b4f5e9b06cb3d1a275948559595248159861eb7d30` |
| `strong_repulsion_hubbard_model_v2_source.zip` | 21,547 | `0644cd012da6c880eeae75c49c479a8b577ef73104bc7adc3fa602d5d26544bb` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `7b4622fb3413f17cb105be50a9a834fb79a29900a9ca13ebe5437ddaade8a725`) at **`2026-12-28 13:45:17 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `strong_repulsion_hubbard_model_v2.pdf.tsr` certifies `strong_repulsion_hubbard_model_v2.pdf` (SHA-256 `593b32fdce6a445f4fc8056bd7d0bfc6e884bc541ac14314dfe22d3c742cad0e`) at **`2026-12-28 13:45:17 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `7b4622fb3413f17cb105be50a9a834fb79a29900a9ca13ebe5437ddaade8a725`) — **Pending Bitcoin confirmation — submitted 2026-12-28 13:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `strong_repulsion_hubbard_model_v2.pdf.ots` certifies `strong_repulsion_hubbard_model_v2.pdf` (SHA-256 `593b32fdce6a445f4fc8056bd7d0bfc6e884bc541ac14314dfe22d3c742cad0e`) — **Pending Bitcoin confirmation — submitted 2026-12-28 13:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **GitHub:** https://github.com/david44hello/paper_strong-repulsion-phase-separation-hubbard-model/tree/v2
- **Wayback Machine** (`https://github.com/david44hello/paper_strong-repulsion-phase-separation-hubbard-model/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_strong-repulsion-phase-separation-hubbard-model`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_strong-repulsion-phase-separation-hubbard-model (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `strong_repulsion_hubbard_model_v2.pdf` and `strong_repulsion_hubbard_model_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
