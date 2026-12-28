# Cryptographic Timestamp Proof — paper_ising-unique-lightest-particle (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_ising-unique-lightest-particle (v1)`
- **Proof Package Generated:** `2026-12-25 16:14:31 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c68ca641d5db136a5105fc522c26523824a24ec8db34acd17c8c1f62320f5e73`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-25 16:14:25 UTC** (signed by DigiCert, serial `0x6FC6CD097BC18DCC2185BB64DE329E67`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #981574 at 2026-12-25 16:39:42 UTC** (block hash `0000000000000000000077558ce6e0cacabe62d9c536f29f20de12b1c34e0e8a`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `ising_unique_lightest_particle_v1.pdf` | 694,425 | `a64d0f4a2dbbcaf49b79a654f65e715976c231c78dedb2b6631b813b9ae04854` |
| `ising_unique_lightest_particle_v1.tex` | 147,047 | `fe0f2a2e10d3d9d83e6d79e8c22ee1deae32b358b965e5dadca5b9dda7ea33a5` |
| `ising_unique_lightest_particle_v1_source.zip` | 45,066 | `d341613be01a2388dcd2d2aca7723f80fe0b197aa2db2afc1e1932934d583cd7` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c68ca641d5db136a5105fc522c26523824a24ec8db34acd17c8c1f62320f5e73`) at **`2026-12-25 16:14:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `ising_unique_lightest_particle_v1.pdf.tsr` certifies `ising_unique_lightest_particle_v1.pdf` (SHA-256 `a64d0f4a2dbbcaf49b79a654f65e715976c231c78dedb2b6631b813b9ae04854`) at **`2026-12-25 16:14:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c68ca641d5db136a5105fc522c26523824a24ec8db34acd17c8c1f62320f5e73`) — **Confirmed in Bitcoin block #981574 at `2026-12-25 16:39:42 UTC`** (block `0000000000000000000077558ce6e0cacabe62d9c536f29f20de12b1c34e0e8a`).
- **OpenTimestamps (`.ots`):** `ising_unique_lightest_particle_v1.pdf.ots` certifies `ising_unique_lightest_particle_v1.pdf` (SHA-256 `a64d0f4a2dbbcaf49b79a654f65e715976c231c78dedb2b6631b813b9ae04854`) — **Confirmed in Bitcoin block #981574 at `2026-12-25 16:39:42 UTC`** (block `0000000000000000000077558ce6e0cacabe62d9c536f29f20de12b1c34e0e8a`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25633629
- **GitHub:** https://github.com/david44hello/paper_ising-unique-lightest-particle/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25633629`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_ising-unique-lightest-particle/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_ising-unique-lightest-particle`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_ising-unique-lightest-particle (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `ising_unique_lightest_particle_v1.pdf` and `ising_unique_lightest_particle_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
