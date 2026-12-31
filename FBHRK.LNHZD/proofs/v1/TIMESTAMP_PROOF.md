# Cryptographic Timestamp Proof — paper_slow_growth_ergodic_perturbations (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_slow_growth_ergodic_perturbations (v1)`
- **Proof Package Generated:** `2026-12-31 16:30:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `422b74731852313d63bd28076568ad7e1ea2794c27cbcf00b8f2ae8bc8212e0a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 16:30:07 UTC** (signed by DigiCert, serial `0x2B4EA64E841059FC474025A57D642C75`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 16:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `slow_growth_ergodic_perturbations_v1.pdf` | 390,155 | `d45654f893b54104e0d76fb2e623e8d32e5dbb428621d192377e0491419b29cb` |
| `slow_growth_ergodic_perturbations_v1.tex` | 35,260 | `44288929a5ab9abdc9c05713000f277e35e938940aaac5074355c2824c0f92ca` |
| `slow_growth_ergodic_perturbations_v1_source.zip` | 12,688 | `78441cd57dc42e501e4c2a71b706b723fa737a197495ac9e4fc11d8121973543` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `422b74731852313d63bd28076568ad7e1ea2794c27cbcf00b8f2ae8bc8212e0a`) at **`2026-12-31 16:30:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `slow_growth_ergodic_perturbations_v1.pdf.tsr` certifies `slow_growth_ergodic_perturbations_v1.pdf` (SHA-256 `d45654f893b54104e0d76fb2e623e8d32e5dbb428621d192377e0491419b29cb`) at **`2026-12-31 16:30:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `422b74731852313d63bd28076568ad7e1ea2794c27cbcf00b8f2ae8bc8212e0a`) — **Pending Bitcoin confirmation — submitted 2026-12-31 16:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `slow_growth_ergodic_perturbations_v1.pdf.ots` certifies `slow_growth_ergodic_perturbations_v1.pdf` (SHA-256 `d45654f893b54104e0d76fb2e623e8d32e5dbb428621d192377e0491419b29cb`) — **Pending Bitcoin confirmation — submitted 2026-12-31 16:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25839676
- **GitHub:** https://github.com/david44hello/paper_slow_growth_ergodic_perturbations/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25839676`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_slow_growth_ergodic_perturbations/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_slow_growth_ergodic_perturbations`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_slow_growth_ergodic_perturbations (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `slow_growth_ergodic_perturbations_v1.pdf` and `slow_growth_ergodic_perturbations_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
