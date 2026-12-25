# Cryptographic Timestamp Proof — paper_3d-ising-ordered-phase-mass-gap (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_3d-ising-ordered-phase-mass-gap (v3)`
- **Proof Package Generated:** `2026-12-25 10:20:23 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `ff55986a324285c57b7483f1e4e9b6ffad931a2238595e00f9c084a93b111911`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-25 10:20:17 UTC** (signed by DigiCert, serial `0x01F4EA7D9EB0ED48D8ED5EA3E5368C33`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-25 10:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `3d_ising_ordered_phase_mass_gap_v3.pdf` | 1,269,882 | `cf80bd359ddc689b0af54a42a8cc20c90a30acb55ce22c42c33b42c30e0926e7` |
| `3d_ising_ordered_phase_mass_gap_v3.tex` | 396,013 | `656c9e4919f98d3aec180d15a7d0e2f4a04ebfd0fc7062d087afa269427b2edb` |
| `3d_ising_ordered_phase_mass_gap_v3_source.zip` | 197,998 | `ddfa943bc842ee50c792a92ec620442b1ad661ba96447f2bbef0c08cecd49aaf` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `ff55986a324285c57b7483f1e4e9b6ffad931a2238595e00f9c084a93b111911`) at **`2026-12-25 10:20:17 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `3d_ising_ordered_phase_mass_gap_v3.pdf.tsr` certifies `3d_ising_ordered_phase_mass_gap_v3.pdf` (SHA-256 `cf80bd359ddc689b0af54a42a8cc20c90a30acb55ce22c42c33b42c30e0926e7`) at **`2026-12-25 10:20:17 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `ff55986a324285c57b7483f1e4e9b6ffad931a2238595e00f9c084a93b111911`) — **Pending Bitcoin confirmation — submitted 2026-12-25 10:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `3d_ising_ordered_phase_mass_gap_v3.pdf.ots` certifies `3d_ising_ordered_phase_mass_gap_v3.pdf` (SHA-256 `cf80bd359ddc689b0af54a42a8cc20c90a30acb55ce22c42c33b42c30e0926e7`) — **Pending Bitcoin confirmation — submitted 2026-12-25 10:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25626609
- **GitHub:** https://github.com/david44hello/paper_3d-ising-ordered-phase-mass-gap/tree/v3
- **Wayback Machine** (`https://zenodo.org/records/25626609`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_3d-ising-ordered-phase-mass-gap/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_3d-ising-ordered-phase-mass-gap`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_3d-ising-ordered-phase-mass-gap (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `3d_ising_ordered_phase_mass_gap_v3.pdf` and `3d_ising_ordered_phase_mass_gap_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
