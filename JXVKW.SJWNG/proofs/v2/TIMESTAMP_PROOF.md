# Cryptographic Timestamp Proof — paper_smooth_conjugacy_contact_anosov_flows (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_smooth_conjugacy_contact_anosov_flows (v2)`
- **Proof Package Generated:** `2026-12-26 10:40:58 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `f92ff5f850eca77ba22ff8d5897b1cbe284ae1dbf4732669b279d12fae75264b`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 10:40:52 UTC** (signed by DigiCert, serial `0x76A95909F5B86D886EDFDD0EF802C823`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 10:40 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `smooth_conjugacy_contact_anosov_flows_v2.pdf` | 417,647 | `e4a91a158eb7d9814c8b780acf994c29ca749514a91a4a6ff9c68268022faae7` |
| `smooth_conjugacy_contact_anosov_flows_v2.tex` | 57,461 | `7db954dc3bf385bf3dd9cf2d1647aee35ce63f1361fafeb8129ba9456791b953` |
| `smooth_conjugacy_contact_anosov_flows_v2_source.zip` | 21,499 | `84e2a81b276d638d911a8337563a6bcc4f1d6f4761bcaef6ed3953c7fdf6c273` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `f92ff5f850eca77ba22ff8d5897b1cbe284ae1dbf4732669b279d12fae75264b`) at **`2026-12-26 10:40:52 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `smooth_conjugacy_contact_anosov_flows_v2.pdf.tsr` certifies `smooth_conjugacy_contact_anosov_flows_v2.pdf` (SHA-256 `e4a91a158eb7d9814c8b780acf994c29ca749514a91a4a6ff9c68268022faae7`) at **`2026-12-26 10:40:52 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `f92ff5f850eca77ba22ff8d5897b1cbe284ae1dbf4732669b279d12fae75264b`) — **Pending Bitcoin confirmation — submitted 2026-12-26 10:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `smooth_conjugacy_contact_anosov_flows_v2.pdf.ots` certifies `smooth_conjugacy_contact_anosov_flows_v2.pdf` (SHA-256 `e4a91a158eb7d9814c8b780acf994c29ca749514a91a4a6ff9c68268022faae7`) — **Pending Bitcoin confirmation — submitted 2026-12-26 10:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25653706
- **GitHub:** https://github.com/david44hello/paper_smooth_conjugacy_contact_anosov_flows/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25653706`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_smooth_conjugacy_contact_anosov_flows/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_smooth_conjugacy_contact_anosov_flows`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_smooth_conjugacy_contact_anosov_flows (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `smooth_conjugacy_contact_anosov_flows_v2.pdf` and `smooth_conjugacy_contact_anosov_flows_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
