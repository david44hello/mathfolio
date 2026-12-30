# Cryptographic Timestamp Proof — paper_finn_starting_problem_plane (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_finn_starting_problem_plane (v1)`
- **Proof Package Generated:** `2026-12-30 00:41:45 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a970ebf9ea69dbd9728e62fd45ca0feef6c324d7b5094592169dde740b36b5a6`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 00:41:39 UTC** (signed by DigiCert, serial `0x0156F17E88D524A291E23AA4A94C7653`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 00:41 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `finn_starting_problem_plane_v1.pdf` | 456,922 | `581329ab49f7aaab90e16b743a5c2da3360ac5c4799d405bdffff5c59f9b1f10` |
| `finn_starting_problem_plane_v1.tex` | 51,466 | `7e898564df656903db825d6b59dbdc8a8eed104d8685bdc2887006de8fdf47bc` |
| `finn_starting_problem_plane_v1_source.zip` | 17,562 | `2d3a6827bf75cbe30db0c4759265aec403012f096dc372dbb7c205c985dcb0a2` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a970ebf9ea69dbd9728e62fd45ca0feef6c324d7b5094592169dde740b36b5a6`) at **`2026-12-30 00:41:39 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `finn_starting_problem_plane_v1.pdf.tsr` certifies `finn_starting_problem_plane_v1.pdf` (SHA-256 `581329ab49f7aaab90e16b743a5c2da3360ac5c4799d405bdffff5c59f9b1f10`) at **`2026-12-30 00:41:39 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a970ebf9ea69dbd9728e62fd45ca0feef6c324d7b5094592169dde740b36b5a6`) — **Pending Bitcoin confirmation — submitted 2026-12-30 00:41 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `finn_starting_problem_plane_v1.pdf.ots` certifies `finn_starting_problem_plane_v1.pdf` (SHA-256 `581329ab49f7aaab90e16b743a5c2da3360ac5c4799d405bdffff5c59f9b1f10`) — **Pending Bitcoin confirmation — submitted 2026-12-30 00:41 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25770118
- **GitHub:** https://github.com/david44hello/paper_finn_starting_problem_plane/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25770118`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_finn_starting_problem_plane/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_finn_starting_problem_plane`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_finn_starting_problem_plane (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `finn_starting_problem_plane_v1.pdf` and `finn_starting_problem_plane_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
