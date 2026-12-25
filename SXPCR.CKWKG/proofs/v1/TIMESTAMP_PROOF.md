# Cryptographic Timestamp Proof — paper_phi4-ising-unique-lightest-particle (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_phi4-ising-unique-lightest-particle (v1)`
- **Proof Package Generated:** `2026-12-25 11:40:28 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `1526b01e9358d4b64fd84750763a9507df36cdb5d2baccb85d1bef3aa7d0e71d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-25 11:40:22 UTC** (signed by DigiCert, serial `0x4C5842EB6DACD23927F937816B147B0B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-25 11:40 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `phi4_ising_unique_lightest_particle_v1.pdf` | 803,559 | `1749084803ba3a9da9e1bd55b9096c00b89edee07a2d23da136f027127aff9f6` |
| `phi4_ising_unique_lightest_particle_v1.tex` | 223,847 | `c07ce973f8a844ce0519bfdd6a053a587e7a1cc613b1ca108de6cad2944a096f` |
| `phi4_ising_unique_lightest_particle_v1_source.zip` | 67,088 | `d73892c1d6f3d23c21d2bc1b6c4d74661f963746bf7c4178ff5aaa3f5ee09707` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `1526b01e9358d4b64fd84750763a9507df36cdb5d2baccb85d1bef3aa7d0e71d`) at **`2026-12-25 11:40:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `phi4_ising_unique_lightest_particle_v1.pdf.tsr` certifies `phi4_ising_unique_lightest_particle_v1.pdf` (SHA-256 `1749084803ba3a9da9e1bd55b9096c00b89edee07a2d23da136f027127aff9f6`) at **`2026-12-25 11:40:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `1526b01e9358d4b64fd84750763a9507df36cdb5d2baccb85d1bef3aa7d0e71d`) — **Pending Bitcoin confirmation — submitted 2026-12-25 11:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `phi4_ising_unique_lightest_particle_v1.pdf.ots` certifies `phi4_ising_unique_lightest_particle_v1.pdf` (SHA-256 `1749084803ba3a9da9e1bd55b9096c00b89edee07a2d23da136f027127aff9f6`) — **Pending Bitcoin confirmation — submitted 2026-12-25 11:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25627788
- **GitHub:** https://github.com/david44hello/paper_phi4-ising-unique-lightest-particle/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25627788`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_phi4-ising-unique-lightest-particle/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_phi4-ising-unique-lightest-particle`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_phi4-ising-unique-lightest-particle (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `phi4_ising_unique_lightest_particle_v1.pdf` and `phi4_ising_unique_lightest_particle_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
