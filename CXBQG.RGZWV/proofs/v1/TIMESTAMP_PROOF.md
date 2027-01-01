# Cryptographic Timestamp Proof — paper_marked_lengths_smooth_structure (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_marked_lengths_smooth_structure (v1)`
- **Proof Package Generated:** `2027-01-01 13:25:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `f73336a3364efab96fe4385d69d4255b406ed586b44eb13091c6be644da54096`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 13:25:06 UTC** (signed by DigiCert, serial `0x2E7DA2CF3DE537561C4C3819238F4A96`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 13:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `marked_lengths_smooth_structure_v1.pdf` | 621,849 | `b443f0d134940e3554083dd7ab509ebc070b005e459f13c3751215647d68f13f` |
| `marked_lengths_smooth_structure_v1.tex` | 131,615 | `aaddd8e01fd707705623bf8c6405598ce0ced8e4c75fb8fca3afe93da04a6262` |
| `marked_lengths_smooth_structure_v1_source.zip` | 40,516 | `4a4189cbbee3e82897d73a4723b96ddad912e4ca6b7f5720b7bf7ec4e16eaced` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `f73336a3364efab96fe4385d69d4255b406ed586b44eb13091c6be644da54096`) at **`2027-01-01 13:25:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `marked_lengths_smooth_structure_v1.pdf.tsr` certifies `marked_lengths_smooth_structure_v1.pdf` (SHA-256 `b443f0d134940e3554083dd7ab509ebc070b005e459f13c3751215647d68f13f`) at **`2027-01-01 13:25:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `f73336a3364efab96fe4385d69d4255b406ed586b44eb13091c6be644da54096`) — **Pending Bitcoin confirmation — submitted 2027-01-01 13:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `marked_lengths_smooth_structure_v1.pdf.ots` certifies `marked_lengths_smooth_structure_v1.pdf` (SHA-256 `b443f0d134940e3554083dd7ab509ebc070b005e459f13c3751215647d68f13f`) — **Pending Bitcoin confirmation — submitted 2027-01-01 13:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25866978
- **GitHub:** https://github.com/david44hello/paper_marked_lengths_smooth_structure/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25866978`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_marked_lengths_smooth_structure/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_marked_lengths_smooth_structure`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_marked_lengths_smooth_structure (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `marked_lengths_smooth_structure_v1.pdf` and `marked_lengths_smooth_structure_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
