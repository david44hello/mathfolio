# Cryptographic Timestamp Proof — paper_stein_weighted_bochner_riesz (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_stein_weighted_bochner_riesz (v1)`
- **Proof Package Generated:** `2026-12-29 03:23:57 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `51f096cf41a0cf39d62017958dfc0e3e62b2e936a56af2aa2895a68c7ea87444`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 03:23:51 UTC** (signed by DigiCert, serial `0x8473D1DFC6E2757DCAB94FA0350F0D51`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 03:23 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `stein_weighted_bochner_riesz_v1.pdf` | 566,730 | `b55eb6a67010ff45f88624077ee8fd32e1e327f9b64392daa884bb9a5923a0ac` |
| `stein_weighted_bochner_riesz_v1.tex` | 88,317 | `3357148ad3f6e70574d2eca338191dc1a14156a47d36157a2c40f95810b5f8ce` |
| `stein_weighted_bochner_riesz_v1_source.zip` | 27,012 | `3c5fa9c43632e416fb9de62aeba6458d9689915dd1464675b8705d716fa20ffd` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `51f096cf41a0cf39d62017958dfc0e3e62b2e936a56af2aa2895a68c7ea87444`) at **`2026-12-29 03:23:51 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `stein_weighted_bochner_riesz_v1.pdf.tsr` certifies `stein_weighted_bochner_riesz_v1.pdf` (SHA-256 `b55eb6a67010ff45f88624077ee8fd32e1e327f9b64392daa884bb9a5923a0ac`) at **`2026-12-29 03:23:51 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `51f096cf41a0cf39d62017958dfc0e3e62b2e936a56af2aa2895a68c7ea87444`) — **Pending Bitcoin confirmation — submitted 2026-12-29 03:23 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `stein_weighted_bochner_riesz_v1.pdf.ots` certifies `stein_weighted_bochner_riesz_v1.pdf` (SHA-256 `b55eb6a67010ff45f88624077ee8fd32e1e327f9b64392daa884bb9a5923a0ac`) — **Pending Bitcoin confirmation — submitted 2026-12-29 03:23 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25736694
- **GitHub:** https://github.com/david44hello/paper_stein_weighted_bochner_riesz/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25736694`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_stein_weighted_bochner_riesz/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_stein_weighted_bochner_riesz`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_stein_weighted_bochner_riesz (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `stein_weighted_bochner_riesz_v1.pdf` and `stein_weighted_bochner_riesz_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
