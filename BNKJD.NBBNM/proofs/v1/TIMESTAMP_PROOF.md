# Cryptographic Timestamp Proof — paper_hadwiger_illumination_lattice_polytopes (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hadwiger_illumination_lattice_polytopes (v1)`
- **Proof Package Generated:** `2026-12-29 13:22:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `29d009f7f81afc057609f3629339f29996542e4ba0c85bb1aaf2ed7a78c9f37c`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 13:22:07 UTC** (signed by DigiCert, serial `0x0B00A643A650E48A7A78644FE1A8B73F`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 13:22 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hadwiger_illumination_lattice_polytopes_v1.pdf` | 647,804 | `1c042719545bd0923d0f2e9af84e8f3c30c7258e2ed47b01c8d83d55b59c7027` |
| `hadwiger_illumination_lattice_polytopes_v1.tex` | 147,964 | `f9fcb3140f15a0dd54ac48b6aae7eadfa5ff9a60b2661df2f56a7703bc04a890` |
| `hadwiger_illumination_lattice_polytopes_v1_source.zip` | 50,909 | `df3ecfe51231c45cfed956a9e0c67db30a713643e256309197b619aa9253b535` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `29d009f7f81afc057609f3629339f29996542e4ba0c85bb1aaf2ed7a78c9f37c`) at **`2026-12-29 13:22:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hadwiger_illumination_lattice_polytopes_v1.pdf.tsr` certifies `hadwiger_illumination_lattice_polytopes_v1.pdf` (SHA-256 `1c042719545bd0923d0f2e9af84e8f3c30c7258e2ed47b01c8d83d55b59c7027`) at **`2026-12-29 13:22:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `29d009f7f81afc057609f3629339f29996542e4ba0c85bb1aaf2ed7a78c9f37c`) — **Pending Bitcoin confirmation — submitted 2026-12-29 13:22 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hadwiger_illumination_lattice_polytopes_v1.pdf.ots` certifies `hadwiger_illumination_lattice_polytopes_v1.pdf` (SHA-256 `1c042719545bd0923d0f2e9af84e8f3c30c7258e2ed47b01c8d83d55b59c7027`) — **Pending Bitcoin confirmation — submitted 2026-12-29 13:22 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25754638
- **GitHub:** https://github.com/david44hello/paper_hadwiger_illumination_lattice_polytopes/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25754638`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hadwiger_illumination_lattice_polytopes/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hadwiger_illumination_lattice_polytopes`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hadwiger_illumination_lattice_polytopes (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hadwiger_illumination_lattice_polytopes_v1.pdf` and `hadwiger_illumination_lattice_polytopes_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
