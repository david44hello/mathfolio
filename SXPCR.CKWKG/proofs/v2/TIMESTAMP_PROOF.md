# Cryptographic Timestamp Proof — paper_phi4-ising-unique-lightest-particle (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_phi4-ising-unique-lightest-particle (v2)`
- **Proof Package Generated:** `2026-12-26 23:30:25 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `485a6d7c74c7b99316cc0056bc6c212632b08c3e69cdd6de4c115f1d4ef10f46`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 23:30:24 UTC** (signed by DigiCert, serial `0x69D5BA8ACFFCF1A078F286BCEF61107B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 23:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `phi4_ising_unique_lightest_particle_v2.pdf` | 807,021 | `499f5d4c371f2ae823cb4e14bc4f410f9c0e28f00db52782d498826a5f2df7f3` |
| `phi4_ising_unique_lightest_particle_v2.tex` | 226,699 | `0ab163f79a0b8af6843f5da4e36b4874cc7dae610d16bc9b6951811a5c15f86e` |
| `phi4_ising_unique_lightest_particle_v2_source.zip` | 67,960 | `1ca59ac7e46411ba6199f7ca4320803edb9a059f88af05dde48c108f6eeb13a2` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `485a6d7c74c7b99316cc0056bc6c212632b08c3e69cdd6de4c115f1d4ef10f46`) at **`2026-12-26 23:30:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `phi4_ising_unique_lightest_particle_v2.pdf.tsr` certifies `phi4_ising_unique_lightest_particle_v2.pdf` (SHA-256 `499f5d4c371f2ae823cb4e14bc4f410f9c0e28f00db52782d498826a5f2df7f3`) at **`2026-12-26 23:30:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `485a6d7c74c7b99316cc0056bc6c212632b08c3e69cdd6de4c115f1d4ef10f46`) — **Pending Bitcoin confirmation — submitted 2026-12-26 23:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `phi4_ising_unique_lightest_particle_v2.pdf.ots` certifies `phi4_ising_unique_lightest_particle_v2.pdf` (SHA-256 `499f5d4c371f2ae823cb4e14bc4f410f9c0e28f00db52782d498826a5f2df7f3`) — **Pending Bitcoin confirmation — submitted 2026-12-26 23:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25670440
- **GitHub:** https://github.com/david44hello/paper_phi4-ising-unique-lightest-particle/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25670440`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_phi4-ising-unique-lightest-particle/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_phi4-ising-unique-lightest-particle`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_phi4-ising-unique-lightest-particle (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `phi4_ising_unique_lightest_particle_v2.pdf` and `phi4_ising_unique_lightest_particle_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
