# Cryptographic Timestamp Proof — paper_pipe_flow_energy_growth (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_pipe_flow_energy_growth (v1)`
- **Proof Package Generated:** `2026-12-27 02:29:21 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a71a1421e7bd996f0bd73994e05d2539a4d3dafaf84330602f627f9e6cb017af`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 02:29:15 UTC** (signed by DigiCert, serial `0x4DF5D3D920F937A6EB09793BC1EF1A1A`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #981784 at 2026-12-27 03:17:11 UTC** (block hash `000000000000000000007577efec5d7d2ac2a1c3c5c4bd7319b4d3f1274d8cca`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `pipe_flow_energy_growth_v1.pdf` | 457,506 | `fcf7dd5ab95ae008763fb82f727293cb0bbe1738e4e443992eb04e466454e92a` |
| `pipe_flow_energy_growth_v1.tex` | 56,193 | `1ab220952834aa0b0a9842537dabd508d3c2f684741421f393c16cbdc9e541a5` |
| `pipe_flow_energy_growth_v1_source.zip` | 21,589 | `eb6b68a9842170394e1079bba690476323d52d3a5b226d71d1db5ac692d423a8` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a71a1421e7bd996f0bd73994e05d2539a4d3dafaf84330602f627f9e6cb017af`) at **`2026-12-27 02:29:15 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `pipe_flow_energy_growth_v1.pdf.tsr` certifies `pipe_flow_energy_growth_v1.pdf` (SHA-256 `fcf7dd5ab95ae008763fb82f727293cb0bbe1738e4e443992eb04e466454e92a`) at **`2026-12-27 02:29:15 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a71a1421e7bd996f0bd73994e05d2539a4d3dafaf84330602f627f9e6cb017af`) — **Confirmed in Bitcoin block #981784 at `2026-12-27 03:17:11 UTC`** (block `000000000000000000007577efec5d7d2ac2a1c3c5c4bd7319b4d3f1274d8cca`).
- **OpenTimestamps (`.ots`):** `pipe_flow_energy_growth_v1.pdf.ots` certifies `pipe_flow_energy_growth_v1.pdf` (SHA-256 `fcf7dd5ab95ae008763fb82f727293cb0bbe1738e4e443992eb04e466454e92a`) — **Confirmed in Bitcoin block #981784 at `2026-12-27 03:17:11 UTC`** (block `000000000000000000007577efec5d7d2ac2a1c3c5c4bd7319b4d3f1274d8cca`).

## Public Links & Third-Party Web Archives
- **GitHub:** https://github.com/david44hello/paper_pipe_flow_energy_growth/releases/tag/v1
- **Wayback Machine** (`https://github.com/david44hello/paper_pipe_flow_energy_growth/releases/tag/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_pipe_flow_energy_growth`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_pipe_flow_energy_growth (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `pipe_flow_energy_growth_v1.pdf` and `pipe_flow_energy_growth_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
