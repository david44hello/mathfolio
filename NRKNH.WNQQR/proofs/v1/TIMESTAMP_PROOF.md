# Cryptographic Timestamp Proof — paper_billiard_ray_energy_slow_approach (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_billiard_ray_energy_slow_approach (v1)`
- **Proof Package Generated:** `2027-01-02 09:05:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6a912f904113da2ae094fbd9f197065ad036eb8ac79435f73d6b394af033fa46`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 09:05:08 UTC** (signed by DigiCert, serial `0xB394A87C16B08A302570B37EDDB6360C`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 09:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `billiard_ray_energy_slow_approach_v1.pdf` | 648,872 | `5829c6821ef6dbc6f8149bc918c030c8c715aa28f655284cdfc167b000bcc33f` |
| `billiard_ray_energy_slow_approach_v1.tex` | 158,324 | `77511a5b7632dddaaa5dcf931bfd727e5490e391e988d3925b1cfe05f39cdcbd` |
| `billiard_ray_energy_slow_approach_v1_source.zip` | 54,562 | `f7eb3d3724abc29ed8427409f4a801905ffb8233868bd98dc95003715532100c` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6a912f904113da2ae094fbd9f197065ad036eb8ac79435f73d6b394af033fa46`) at **`2027-01-02 09:05:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `billiard_ray_energy_slow_approach_v1.pdf.tsr` certifies `billiard_ray_energy_slow_approach_v1.pdf` (SHA-256 `5829c6821ef6dbc6f8149bc918c030c8c715aa28f655284cdfc167b000bcc33f`) at **`2027-01-02 09:05:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6a912f904113da2ae094fbd9f197065ad036eb8ac79435f73d6b394af033fa46`) — **Pending Bitcoin confirmation — submitted 2027-01-02 09:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `billiard_ray_energy_slow_approach_v1.pdf.ots` certifies `billiard_ray_energy_slow_approach_v1.pdf` (SHA-256 `5829c6821ef6dbc6f8149bc918c030c8c715aa28f655284cdfc167b000bcc33f`) — **Pending Bitcoin confirmation — submitted 2027-01-02 09:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25893049
- **GitHub:** https://github.com/david44hello/paper_billiard_ray_energy_slow_approach/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25893049`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_billiard_ray_energy_slow_approach/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_billiard_ray_energy_slow_approach`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_billiard_ray_energy_slow_approach (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `billiard_ray_energy_slow_approach_v1.pdf` and `billiard_ray_energy_slow_approach_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
