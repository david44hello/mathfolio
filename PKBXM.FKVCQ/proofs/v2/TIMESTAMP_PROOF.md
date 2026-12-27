# Cryptographic Timestamp Proof — paper_critical_quartic_field_correlations (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_critical_quartic_field_correlations (v2)`
- **Proof Package Generated:** `2026-12-27 11:20:38 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `d7f2607987773c79240e093805eca81d11b23536cd32c7275af3a54877af6452`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 11:20:32 UTC** (signed by DigiCert, serial `0x1BF7E6CB38654A5A44DF05733E3D3BC9`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 11:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `critical_quartic_field_correlations_v2.pdf` | 359,534 | `200c188ea4526daf82e2e1d7e97c6999afec3eed8676574de0d58f146857f174` |
| `critical_quartic_field_correlations_v2.tex` | 28,065 | `80bcf3b51e839926d0c1cb639755d4bfc3582e3dfcdae90eb608fbb114dfbae3` |
| `critical_quartic_field_correlations_v2_source.zip` | 11,170 | `abddb3e921c6746c1f71c7d8c6ead0b62e671ccbbd127452f25f53688c555f5a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `d7f2607987773c79240e093805eca81d11b23536cd32c7275af3a54877af6452`) at **`2026-12-27 11:20:32 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `critical_quartic_field_correlations_v2.pdf.tsr` certifies `critical_quartic_field_correlations_v2.pdf` (SHA-256 `200c188ea4526daf82e2e1d7e97c6999afec3eed8676574de0d58f146857f174`) at **`2026-12-27 11:20:32 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `d7f2607987773c79240e093805eca81d11b23536cd32c7275af3a54877af6452`) — **Pending Bitcoin confirmation — submitted 2026-12-27 11:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `critical_quartic_field_correlations_v2.pdf.ots` certifies `critical_quartic_field_correlations_v2.pdf` (SHA-256 `200c188ea4526daf82e2e1d7e97c6999afec3eed8676574de0d58f146857f174`) — **Pending Bitcoin confirmation — submitted 2026-12-27 11:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25684553
- **GitHub:** https://github.com/david44hello/paper_critical_quartic_field_correlations/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25684553`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_critical_quartic_field_correlations/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_critical_quartic_field_correlations`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_critical_quartic_field_correlations (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `critical_quartic_field_correlations_v2.pdf` and `critical_quartic_field_correlations_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
