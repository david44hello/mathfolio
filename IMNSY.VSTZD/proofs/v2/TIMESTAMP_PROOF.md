# Cryptographic Timestamp Proof — paper_bsd_rank_cm_equivariant (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_bsd_rank_cm_equivariant (v2)`
- **Proof Package Generated:** `2026-12-24 17:12:19 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `681e89905fd2683b1ded3d0f4eed05c0d4e0f71c4b6bb18fe8e3d41421f7c97f`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 17:12:12 UTC** (signed by DigiCert, serial `0xA2905D2F70E081E1D336EEF088492B69`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 17:12 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `bsd_rank_cm_equivariant_v2.pdf` | 586,688 | `f3a70f6adbbf5e0db741927da2040d53049259cbdd7d3c07c4fa3c6a86f4d400` |
| `bsd_rank_cm_equivariant_v2.tex` | 95,768 | `e196f72f4f31c1d1e1e8e1ac5a656d72f074b96cf04212b15859175b9241735d` |
| `bsd_rank_cm_equivariant_v2_source.zip` | 82,595 | `540a8a0a2ded7f8817f6efa9a584b12fbd8ed095e8b743b6ba141820471d18cf` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `681e89905fd2683b1ded3d0f4eed05c0d4e0f71c4b6bb18fe8e3d41421f7c97f`) at **`2026-12-24 17:12:12 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `bsd_rank_cm_equivariant_v2.pdf.tsr` certifies `bsd_rank_cm_equivariant_v2.pdf` (SHA-256 `f3a70f6adbbf5e0db741927da2040d53049259cbdd7d3c07c4fa3c6a86f4d400`) at **`2026-12-24 17:12:13 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `681e89905fd2683b1ded3d0f4eed05c0d4e0f71c4b6bb18fe8e3d41421f7c97f`) — **Pending Bitcoin confirmation — submitted 2026-12-24 17:12 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `bsd_rank_cm_equivariant_v2.pdf.ots` certifies `bsd_rank_cm_equivariant_v2.pdf` (SHA-256 `f3a70f6adbbf5e0db741927da2040d53049259cbdd7d3c07c4fa3c6a86f4d400`) — **Pending Bitcoin confirmation — submitted 2026-12-24 17:12 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25607795
- **GitHub:** https://github.com/david44hello/paper_bsd_rank_cm_equivariant/tree/v2
- **Wayback Machine** (`https://zenodo.org/records/25607795`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_bsd_rank_cm_equivariant/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_bsd_rank_cm_equivariant`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_bsd_rank_cm_equivariant (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `bsd_rank_cm_equivariant_v2.pdf` and `bsd_rank_cm_equivariant_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
