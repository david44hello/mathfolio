# Cryptographic Timestamp Proof — paper_soft_potential_boltzmann_fisher (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_soft_potential_boltzmann_fisher (v1)`
- **Proof Package Generated:** `2026-12-31 21:30:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c46d9d6429e58452e91b42852685835b7bed2ffa521e53af8505bb10bbb78456`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 21:30:06 UTC** (signed by DigiCert, serial `0x54FFA9BE8EA200501E4BBFDDB61EA208`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 21:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `soft_potential_boltzmann_fisher_v1.pdf` | 892,123 | `775f83108b9bc5ee1d1192a8f3dd11fd2ba0ac023cf9ee6ccf70f4e99343509c` |
| `soft_potential_boltzmann_fisher_v1.tex` | 214,302 | `a72d68f6ae13e5e06ec4fad13000b3ba590ebc214224cd6d71fe56a0e3dae20f` |
| `soft_potential_boltzmann_fisher_v1_source.zip` | 59,943 | `63a222780e8177ea6a190c848b7c0e654bfd78bfc7593978d38cd2e6697743b0` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c46d9d6429e58452e91b42852685835b7bed2ffa521e53af8505bb10bbb78456`) at **`2026-12-31 21:30:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `soft_potential_boltzmann_fisher_v1.pdf.tsr` certifies `soft_potential_boltzmann_fisher_v1.pdf` (SHA-256 `775f83108b9bc5ee1d1192a8f3dd11fd2ba0ac023cf9ee6ccf70f4e99343509c`) at **`2026-12-31 21:30:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c46d9d6429e58452e91b42852685835b7bed2ffa521e53af8505bb10bbb78456`) — **Pending Bitcoin confirmation — submitted 2026-12-31 21:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `soft_potential_boltzmann_fisher_v1.pdf.ots` certifies `soft_potential_boltzmann_fisher_v1.pdf` (SHA-256 `775f83108b9bc5ee1d1192a8f3dd11fd2ba0ac023cf9ee6ccf70f4e99343509c`) — **Pending Bitcoin confirmation — submitted 2026-12-31 21:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25848485
- **GitHub:** https://github.com/david44hello/paper_soft_potential_boltzmann_fisher/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25848485`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_soft_potential_boltzmann_fisher/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_soft_potential_boltzmann_fisher`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_soft_potential_boltzmann_fisher (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `soft_potential_boltzmann_fisher_v1.pdf` and `soft_potential_boltzmann_fisher_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
