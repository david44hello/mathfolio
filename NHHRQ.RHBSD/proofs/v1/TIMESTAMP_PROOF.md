# Cryptographic Timestamp Proof — paper_exotic_s2xs2 (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_exotic_s2xs2 (v1)`
- **Proof Package Generated:** `2026-12-25 21:00:25 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `396663d2a55d50f712213b227b2d3b82e457deea7d9c95654c573fffb166b304`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-25 21:00:19 UTC** (signed by DigiCert, serial `0xE82A8F18EAA152B21C3A6503CE087BBD`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #981599 at 2026-12-25 21:15:04 UTC** (block hash `000000000000000000010cddfb5977b460c2682493a38109cbadbace4eeeda5c`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `exotic_s2xs2.pdf` | 672,359 | `3a97a9f3ee5f0e1bbde0332bb62eda113d3a06edf9ca14c8d4289924ca524818` |
| `exotic_s2xs2.tex` | 133,111 | `a8e5da9e6596938462abaaccc716439ef0ac87dee87ad29e9c4d42feef545dde` |
| `exotic_s2xs2_source.zip` | 41,521 | `ab13ddf8a98faa5253ebeedad4fd7839651ed3f3344ac4bdae6234f7be9cfee3` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `396663d2a55d50f712213b227b2d3b82e457deea7d9c95654c573fffb166b304`) at **`2026-12-25 21:00:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `exotic_s2xs2.pdf.tsr` certifies `exotic_s2xs2.pdf` (SHA-256 `3a97a9f3ee5f0e1bbde0332bb62eda113d3a06edf9ca14c8d4289924ca524818`) at **`2026-12-25 21:00:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `396663d2a55d50f712213b227b2d3b82e457deea7d9c95654c573fffb166b304`) — **Confirmed in Bitcoin block #981599 at `2026-12-25 21:15:04 UTC`** (block `000000000000000000010cddfb5977b460c2682493a38109cbadbace4eeeda5c`).
- **OpenTimestamps (`.ots`):** `exotic_s2xs2.pdf.ots` certifies `exotic_s2xs2.pdf` (SHA-256 `3a97a9f3ee5f0e1bbde0332bb62eda113d3a06edf9ca14c8d4289924ca524818`) — **Confirmed in Bitcoin block #981599 at `2026-12-25 21:15:04 UTC`** (block `000000000000000000010cddfb5977b460c2682493a38109cbadbace4eeeda5c`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25640638
- **GitHub:** https://github.com/david44hello/paper_exotic_s2xs2/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25640638`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_exotic_s2xs2/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_exotic_s2xs2`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_exotic_s2xs2 (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `exotic_s2xs2.pdf` and `exotic_s2xs2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
