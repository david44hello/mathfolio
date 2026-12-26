# Cryptographic Timestamp Proof — paper_polya_initial_ranks_high_dimension (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_polya_initial_ranks_high_dimension (v1)`
- **Proof Package Generated:** `2026-12-26 10:35:32 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `fa6d49d5d444ee3d990e1a68e6a512ced1671f80d03c92605603ad59895d58ce`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 10:35:25 UTC** (signed by DigiCert, serial `0x3B72C395EC8A476C709C3ADB14670956`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 10:35 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `polya_initial_ranks_high_dimension_v1.pdf` | 470,031 | `2066c1ec448e2500f8a36e14c1852f8e1b7c91e2b39697c74439aa4ad7047e4f` |
| `polya_initial_ranks_high_dimension_v1.tex` | 62,026 | `56d84a8d18c08231c4fdd00678a418eb82eed49bc69f00f52ba2f9e7b33d1414` |
| `polya_initial_ranks_high_dimension_v1_source.zip` | 23,974 | `625d7e1f3e140bc5f0765192cf93767da3d59ba3e3a4276c63146681bccbefd8` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `fa6d49d5d444ee3d990e1a68e6a512ced1671f80d03c92605603ad59895d58ce`) at **`2026-12-26 10:35:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `polya_initial_ranks_high_dimension_v1.pdf.tsr` certifies `polya_initial_ranks_high_dimension_v1.pdf` (SHA-256 `2066c1ec448e2500f8a36e14c1852f8e1b7c91e2b39697c74439aa4ad7047e4f`) at **`2026-12-26 10:35:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `fa6d49d5d444ee3d990e1a68e6a512ced1671f80d03c92605603ad59895d58ce`) — **Pending Bitcoin confirmation — submitted 2026-12-26 10:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `polya_initial_ranks_high_dimension_v1.pdf.ots` certifies `polya_initial_ranks_high_dimension_v1.pdf` (SHA-256 `2066c1ec448e2500f8a36e14c1852f8e1b7c91e2b39697c74439aa4ad7047e4f`) — **Pending Bitcoin confirmation — submitted 2026-12-26 10:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25653674
- **GitHub:** https://github.com/david44hello/paper_polya_initial_ranks_high_dimension/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25653674`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_polya_initial_ranks_high_dimension/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_polya_initial_ranks_high_dimension`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_polya_initial_ranks_high_dimension (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `polya_initial_ranks_high_dimension_v1.pdf` and `polya_initial_ranks_high_dimension_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
