# Cryptographic Timestamp Proof — paper_pair_overlaps_random_illumination (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_pair_overlaps_random_illumination (v1)`
- **Proof Package Generated:** `2026-12-28 18:25:48 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `80a6174937a12094eb8338f468d16b5aad5c6ee6dbc0ccc721627f8cd7068cc8`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 18:25:41 UTC** (signed by DigiCert, serial `0xC75DB64D65813522260D95D9F16C50F8`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 18:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `pair_overlaps_random_illumination_v1.pdf` | 543,124 | `8ff363d11c38ac72f031673327a8d5f7922edd9a29f30e66aa5018d49993b73f` |
| `pair_overlaps_random_illumination_v1.tex` | 116,268 | `7821dd1fab974ab32195aa9229dfba84802bb70041157170a9b5b06293c623a2` |
| `pair_overlaps_random_illumination_v1_source.zip` | 40,224 | `53eb32df89eb3bd5de7d61e5e66557fd911cbd7e54a92ad44189f06ef58f216f` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `80a6174937a12094eb8338f468d16b5aad5c6ee6dbc0ccc721627f8cd7068cc8`) at **`2026-12-28 18:25:41 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `pair_overlaps_random_illumination_v1.pdf.tsr` certifies `pair_overlaps_random_illumination_v1.pdf` (SHA-256 `8ff363d11c38ac72f031673327a8d5f7922edd9a29f30e66aa5018d49993b73f`) at **`2026-12-28 18:25:41 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `80a6174937a12094eb8338f468d16b5aad5c6ee6dbc0ccc721627f8cd7068cc8`) — **Pending Bitcoin confirmation — submitted 2026-12-28 18:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `pair_overlaps_random_illumination_v1.pdf.ots` certifies `pair_overlaps_random_illumination_v1.pdf` (SHA-256 `8ff363d11c38ac72f031673327a8d5f7922edd9a29f30e66aa5018d49993b73f`) — **Pending Bitcoin confirmation — submitted 2026-12-28 18:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25725111
- **GitHub:** https://github.com/david44hello/paper_pair_overlaps_random_illumination/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25725111`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_pair_overlaps_random_illumination/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_pair_overlaps_random_illumination`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_pair_overlaps_random_illumination (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `pair_overlaps_random_illumination_v1.pdf` and `pair_overlaps_random_illumination_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
