# Cryptographic Timestamp Proof — paper_finite_stefan_boltzmann (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_finite_stefan_boltzmann (v2)`
- **Proof Package Generated:** `2026-12-26 09:55:38 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `cf7a2add852fa9c5d19fa2e09e78f9588cebf415f1024169582d9a3798a99996`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 09:55:32 UTC** (signed by DigiCert, serial `0x0350FB7DD47856A958E93DAF83E96DCA`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 09:55 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `finite_stefan_boltzmann_law_v2.pdf` | 927,337 | `607f550b990dd5d789bec0f9cdd83f1364d77027a7d97953d89d80186a985987` |
| `finite_stefan_boltzmann_law_v2.tex` | 137,151 | `a23b61c664540c6ece92b19ab5740d3f9bf36c1aa998ec7c83b22ff9152564c9` |
| `finite_stefan_boltzmann_law_v2_source.zip` | 217,530 | `a4db5ec907a3fd06e41189d2bd8c5d253d8439aabea9b8e45cc40a3929c670ef` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `cf7a2add852fa9c5d19fa2e09e78f9588cebf415f1024169582d9a3798a99996`) at **`2026-12-26 09:55:32 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `finite_stefan_boltzmann_law_v2.pdf.tsr` certifies `finite_stefan_boltzmann_law_v2.pdf` (SHA-256 `607f550b990dd5d789bec0f9cdd83f1364d77027a7d97953d89d80186a985987`) at **`2026-12-26 09:55:32 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `cf7a2add852fa9c5d19fa2e09e78f9588cebf415f1024169582d9a3798a99996`) — **Pending Bitcoin confirmation — submitted 2026-12-26 09:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `finite_stefan_boltzmann_law_v2.pdf.ots` certifies `finite_stefan_boltzmann_law_v2.pdf` (SHA-256 `607f550b990dd5d789bec0f9cdd83f1364d77027a7d97953d89d80186a985987`) — **Pending Bitcoin confirmation — submitted 2026-12-26 09:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25651595
- **GitHub:** https://github.com/david44hello/paper_finite_stefan_boltzmann/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25651595`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_finite_stefan_boltzmann/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_finite_stefan_boltzmann`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_finite_stefan_boltzmann (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `finite_stefan_boltzmann_law_v2.pdf` and `finite_stefan_boltzmann_law_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
