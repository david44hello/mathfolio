# Cryptographic Timestamp Proof — Paper 255-D (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `Paper 255-D (v1)`
- **Proof Package Generated:** `2026-12-23 05:05:07 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `47f4323629844a6c551ad4d5873c31f235a33c75155d5d1c6782967fe25e7a64`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 05:05:01 UTC** (signed by DigiCert, serial `0x80915AE03C956A7A77E36FFBEA8E967B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 05:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `metric_current_free_strong_tits_higher_rank_smooth4_v1.pdf` | 810,520 | `c58bfd6b9e673c6fe4ee72181accdfdc1cb32b83e31d16a16f5a27939ea2f436` |
| `metric_current_free_strong_tits_higher_rank_smooth4.tex` | 243,063 | `2ca1262e18eeab8385439eb110d3d14f9248169f11fc4a8147f8198552f483bd` |
| `metric_current_free_strong_tits_higher_rank_smooth4_v1_source.zip` | 69,963 | `abbd820a8b7ae27fc03342305b045afe6abf708f59fc6e31e11a1b6c105ebfad` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `47f4323629844a6c551ad4d5873c31f235a33c75155d5d1c6782967fe25e7a64`) at **`2026-12-23 05:05:01 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `metric_current_free_strong_tits_higher_rank_smooth4_v1.pdf.tsr` certifies `metric_current_free_strong_tits_higher_rank_smooth4_v1.pdf` (SHA-256 `c58bfd6b9e673c6fe4ee72181accdfdc1cb32b83e31d16a16f5a27939ea2f436`) at **`2026-12-23 05:05:01 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `47f4323629844a6c551ad4d5873c31f235a33c75155d5d1c6782967fe25e7a64`) — **Pending Bitcoin confirmation — submitted 2026-12-23 05:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `metric_current_free_strong_tits_higher_rank_smooth4_v1.pdf.ots` certifies `metric_current_free_strong_tits_higher_rank_smooth4_v1.pdf` (SHA-256 `c58bfd6b9e673c6fe4ee72181accdfdc1cb32b83e31d16a16f5a27939ea2f436`) — **Pending Bitcoin confirmation — submitted 2026-12-23 05:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25552527
- **GitHub:** https://github.com/david44hello/paper_metric-current-free-strong-tits-higher-rank-smooth4/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25552527`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_metric-current-free-strong-tits-higher-rank-smooth4/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_metric-current-free-strong-tits-higher-rank-smooth4`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_metric-current-free-strong-tits-higher-rank-smooth4 (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `metric_current_free_strong_tits_higher_rank_smooth4_v1.pdf` and `metric_current_free_strong_tits_higher_rank_smooth4_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
