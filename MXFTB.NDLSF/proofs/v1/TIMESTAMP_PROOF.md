# Cryptographic Timestamp Proof — paper_limit_cycles_closed_surfaces (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_limit_cycles_closed_surfaces (v1)`
- **Proof Package Generated:** `2026-12-29 09:25:42 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `7c8d6a66948b1bd61a0eb8dcf31e4b6731b42731e19e29c21105bdba05dacdde`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 09:25:36 UTC** (signed by DigiCert, serial `0x0479D9BD9FA6BF517805B13CE727A84C`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 09:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `limit_cycles_closed_surfaces_v1.pdf` | 457,239 | `891542c5b7178e2ea4efe841a27224c03f96b1cf0bd5215e7a6a2a03600c54ab` |
| `limit_cycles_closed_surfaces_v1.tex` | 67,246 | `63f3223d8d58d42cf51dcf6496b7ab7ee2f4cefde2aa5eb95c16c4795cc3f25c` |
| `limit_cycles_closed_surfaces_v1_source.zip` | 24,171 | `46f7284fb753c890b7d9d0abf0086cd255386726448556a9e835998a197915af` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `7c8d6a66948b1bd61a0eb8dcf31e4b6731b42731e19e29c21105bdba05dacdde`) at **`2026-12-29 09:25:36 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `limit_cycles_closed_surfaces_v1.pdf.tsr` certifies `limit_cycles_closed_surfaces_v1.pdf` (SHA-256 `891542c5b7178e2ea4efe841a27224c03f96b1cf0bd5215e7a6a2a03600c54ab`) at **`2026-12-29 09:25:36 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `7c8d6a66948b1bd61a0eb8dcf31e4b6731b42731e19e29c21105bdba05dacdde`) — **Pending Bitcoin confirmation — submitted 2026-12-29 09:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `limit_cycles_closed_surfaces_v1.pdf.ots` certifies `limit_cycles_closed_surfaces_v1.pdf` (SHA-256 `891542c5b7178e2ea4efe841a27224c03f96b1cf0bd5215e7a6a2a03600c54ab`) — **Pending Bitcoin confirmation — submitted 2026-12-29 09:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25747250
- **GitHub:** https://github.com/david44hello/paper_limit_cycles_closed_surfaces/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25747250`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_limit_cycles_closed_surfaces/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_limit_cycles_closed_surfaces`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `limit_cycles_closed_surfaces_v1.pdf` and `limit_cycles_closed_surfaces_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
