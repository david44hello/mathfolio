# Cryptographic Timestamp Proof — paper_hadwiger_illumination_few_level_polytopes (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hadwiger_illumination_few_level_polytopes (v1)`
- **Proof Package Generated:** `2026-12-28 18:10:43 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c0596a710aa8a8a6011662a9136eef60818dcaa425a06808ce1aec54c895d7eb`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 18:10:36 UTC** (signed by DigiCert, serial `0xA4CD9F2D51A0F9967CC648F34645F4BA`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 18:10 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hadwiger_illumination_few_level_polytopes_v1.pdf` | 559,543 | `22a84448c92b5a57731ae31e0ef0ef72916175efda4251089755470577878ffa` |
| `hadwiger_illumination_few_level_polytopes_v1.tex` | 123,494 | `f2664d89cc6877ae5dfe3060ebe8d7256ec243fefb9690d9b82f2dbe1793cf80` |
| `hadwiger_illumination_few_level_polytopes_v1_source.zip` | 40,722 | `b3170569b5a5af229ecfd0e23ddfb8fb0bdd5fe11948f59c26f7704d3fde31b8` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c0596a710aa8a8a6011662a9136eef60818dcaa425a06808ce1aec54c895d7eb`) at **`2026-12-28 18:10:36 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hadwiger_illumination_few_level_polytopes_v1.pdf.tsr` certifies `hadwiger_illumination_few_level_polytopes_v1.pdf` (SHA-256 `22a84448c92b5a57731ae31e0ef0ef72916175efda4251089755470577878ffa`) at **`2026-12-28 18:10:36 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c0596a710aa8a8a6011662a9136eef60818dcaa425a06808ce1aec54c895d7eb`) — **Pending Bitcoin confirmation — submitted 2026-12-28 18:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hadwiger_illumination_few_level_polytopes_v1.pdf.ots` certifies `hadwiger_illumination_few_level_polytopes_v1.pdf` (SHA-256 `22a84448c92b5a57731ae31e0ef0ef72916175efda4251089755470577878ffa`) — **Pending Bitcoin confirmation — submitted 2026-12-28 18:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25725045
- **GitHub:** https://github.com/david44hello/paper_hadwiger_illumination_few_level_polytopes/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25725045`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hadwiger_illumination_few_level_polytopes/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hadwiger_illumination_few_level_polytopes`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hadwiger_illumination_few_level_polytopes (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hadwiger_illumination_few_level_polytopes_v1.pdf` and `hadwiger_illumination_few_level_polytopes_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
