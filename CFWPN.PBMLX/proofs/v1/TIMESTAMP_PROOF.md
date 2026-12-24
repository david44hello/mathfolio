# Cryptographic Timestamp Proof — paper_2d-phi4-asymptotic-completeness (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_2d-phi4-asymptotic-completeness (v1)`
- **Proof Package Generated:** `2026-12-24 13:10:17 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `bff38eaacea94de5d30bbd3a8c569d318fd66fe3b98a49a0e9c750869fa4e0e1`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 13:10:11 UTC** (signed by DigiCert, serial `0x9BA2A6D4385381337BC73D6E5A18ECFC`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 13:10 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `2d_phi4_asymptotic_completeness_v1.pdf` | 582,917 | `5e5821bc937c014d29b5eb499cbfdb79019224195ce7289ab73c4734be533723` |
| `2d_phi4_asymptotic_completeness_v1.tex` | 88,832 | `c47b2cba2faa249191989941a2dda84077b5e33c25823cef6a8ad814af307fd1` |
| `2d_phi4_asymptotic_completeness_v1_source.zip` | 29,701 | `c6a27bd8acda3d1efa54543da7bc3c94a28f1fdce879cc2957d6b2faee7619c2` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `bff38eaacea94de5d30bbd3a8c569d318fd66fe3b98a49a0e9c750869fa4e0e1`) at **`2026-12-24 13:10:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `2d_phi4_asymptotic_completeness_v1.pdf.tsr` certifies `2d_phi4_asymptotic_completeness_v1.pdf` (SHA-256 `5e5821bc937c014d29b5eb499cbfdb79019224195ce7289ab73c4734be533723`) at **`2026-12-24 13:10:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `bff38eaacea94de5d30bbd3a8c569d318fd66fe3b98a49a0e9c750869fa4e0e1`) — **Pending Bitcoin confirmation — submitted 2026-12-24 13:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `2d_phi4_asymptotic_completeness_v1.pdf.ots` certifies `2d_phi4_asymptotic_completeness_v1.pdf` (SHA-256 `5e5821bc937c014d29b5eb499cbfdb79019224195ce7289ab73c4734be533723`) — **Pending Bitcoin confirmation — submitted 2026-12-24 13:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25601636
- **GitHub:** https://github.com/david44hello/paper_2d-phi4-asymptotic-completeness/tree/v1
- **Wayback Machine** (`https://zenodo.org/records/25601636`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_2d-phi4-asymptotic-completeness/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_2d-phi4-asymptotic-completeness`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_2d-phi4-asymptotic-completeness (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `2d_phi4_asymptotic_completeness_v1.pdf` and `2d_phi4_asymptotic_completeness_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
