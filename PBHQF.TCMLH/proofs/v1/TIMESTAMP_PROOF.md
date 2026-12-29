# Cryptographic Timestamp Proof — paper_magnon_three_dimensional_laws (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_magnon_three_dimensional_laws (v1)`
- **Proof Package Generated:** `2026-12-29 04:32:06 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `2381cc568de5c83ddf5055f4543035655956e919bb7197a105ecf1bb889f91ad`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 04:32:00 UTC** (signed by DigiCert, serial `0x9B21B5FD911E84AA56F89BB8E76026C5`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 04:32 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `magnon_three_dimensional_laws_v1.pdf` | 914,654 | `3f13d8bb90de31b6448996c1eadb3ead47fa2e2d886f9d4723f78b2a375cdf41` |
| `magnon_three_dimensional_laws_v1.tex` | 167,305 | `51d33727ddee033beaf7edb2a878c8a4eac3fd0cec94114c87406a8774c12cd8` |
| `magnon_three_dimensional_laws_v1_source.zip` | 195,207 | `e4be9c0f5497da76f43d365fa6f5f6b127430c18c037901c7b69644437cd9f72` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `2381cc568de5c83ddf5055f4543035655956e919bb7197a105ecf1bb889f91ad`) at **`2026-12-29 04:32:00 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `magnon_three_dimensional_laws_v1.pdf.tsr` certifies `magnon_three_dimensional_laws_v1.pdf` (SHA-256 `3f13d8bb90de31b6448996c1eadb3ead47fa2e2d886f9d4723f78b2a375cdf41`) at **`2026-12-29 04:32:00 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `2381cc568de5c83ddf5055f4543035655956e919bb7197a105ecf1bb889f91ad`) — **Pending Bitcoin confirmation — submitted 2026-12-29 04:32 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `magnon_three_dimensional_laws_v1.pdf.ots` certifies `magnon_three_dimensional_laws_v1.pdf` (SHA-256 `3f13d8bb90de31b6448996c1eadb3ead47fa2e2d886f9d4723f78b2a375cdf41`) — **Pending Bitcoin confirmation — submitted 2026-12-29 04:32 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25738091
- **GitHub:** https://github.com/david44hello/paper_magnon_three_dimensional_laws/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25738091`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_magnon_three_dimensional_laws/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_magnon_three_dimensional_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_magnon_three_dimensional_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `magnon_three_dimensional_laws_v1.pdf` and `magnon_three_dimensional_laws_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
