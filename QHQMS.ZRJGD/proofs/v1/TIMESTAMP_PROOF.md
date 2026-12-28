# Cryptographic Timestamp Proof — paper_ellipsoids_beat_ball_eigenvalue_sums (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_ellipsoids_beat_ball_eigenvalue_sums (v1)`
- **Proof Package Generated:** `2026-12-26 09:05:25 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `ee714d65e70a99d12c59bee5071ca7c08df52af2f888dc3d724cb77c3762e2cb`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 09:05:19 UTC** (signed by DigiCert, serial `0x4CF59630468E6EBD8E329D9205EE4C6B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #981672 at 2026-12-26 09:56:17 UTC** (block hash `000000000000000000019f9df6e7d3bf6020d2477da18f06576e21214b243ae2`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `ellipsoids_beat_ball_eigenvalue_sums_v1.pdf` | 377,836 | `d4a9c605b2fe8fa9e7bb9b15825421f1a8dd3acd48e3ccc3d165ea2d755e584b` |
| `ellipsoids_beat_ball_eigenvalue_sums_v1.tex` | 38,670 | `73d6bd83b752709c12676c676f25fd982611cfd228a698a88eb11102006e04d4` |
| `ellipsoids_beat_ball_eigenvalue_sums_v1_source.zip` | 14,811 | `494c3f1e4c4a0fdb02dc3e3dc394951b241333cd4fac97521484272378ef4828` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `ee714d65e70a99d12c59bee5071ca7c08df52af2f888dc3d724cb77c3762e2cb`) at **`2026-12-26 09:05:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `ellipsoids_beat_ball_eigenvalue_sums_v1.pdf.tsr` certifies `ellipsoids_beat_ball_eigenvalue_sums_v1.pdf` (SHA-256 `d4a9c605b2fe8fa9e7bb9b15825421f1a8dd3acd48e3ccc3d165ea2d755e584b`) at **`2026-12-26 09:05:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `ee714d65e70a99d12c59bee5071ca7c08df52af2f888dc3d724cb77c3762e2cb`) — **Confirmed in Bitcoin block #981672 at `2026-12-26 09:56:17 UTC`** (block `000000000000000000019f9df6e7d3bf6020d2477da18f06576e21214b243ae2`).
- **OpenTimestamps (`.ots`):** `ellipsoids_beat_ball_eigenvalue_sums_v1.pdf.ots` certifies `ellipsoids_beat_ball_eigenvalue_sums_v1.pdf` (SHA-256 `d4a9c605b2fe8fa9e7bb9b15825421f1a8dd3acd48e3ccc3d165ea2d755e584b`) — **Confirmed in Bitcoin block #981672 at `2026-12-26 09:56:17 UTC`** (block `000000000000000000019f9df6e7d3bf6020d2477da18f06576e21214b243ae2`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25651652
- **GitHub:** https://github.com/david44hello/paper_ellipsoids_beat_ball_eigenvalue_sums/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25651652`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_ellipsoids_beat_ball_eigenvalue_sums/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_ellipsoids_beat_ball_eigenvalue_sums`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_ellipsoids_beat_ball_eigenvalue_sums (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `ellipsoids_beat_ball_eigenvalue_sums_v1.pdf` and `ellipsoids_beat_ball_eigenvalue_sums_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
