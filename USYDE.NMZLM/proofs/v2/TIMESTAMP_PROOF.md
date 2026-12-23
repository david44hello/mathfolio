# Cryptographic Timestamp Proof — paper_four-orbifold-ricci-scalar (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_four-orbifold-ricci-scalar (v2)`
- **Proof Package Generated:** `2026-12-23 01:56:18 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `4763c7abfb499eb9be70d58c7c9af396f01411f88e52ec679b76c6ec87eb32d2`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 01:56:12 UTC** (signed by DigiCert, serial `0x972CC7755ABEAB070DC20ECA57F65585`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 01:56 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `four_orbifold_ricci_scalar_v2_frozen.pdf` | 565,492 | `c39f96f181a2fc97c989def5390389c9be7d053e4e2f9efe4e33ed89e2bde273` |
| `four_orbifold_ricci_scalar_v2.tex` | 70,486 | `63383c90d5fc9ab2e19fda56b084acfe65c796400c2e9dbe58e6a1d2ab95b390` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `4763c7abfb499eb9be70d58c7c9af396f01411f88e52ec679b76c6ec87eb32d2`) at **`2026-12-23 01:56:12 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `four_orbifold_ricci_scalar_v2_frozen.pdf.tsr` certifies `four_orbifold_ricci_scalar_v2_frozen.pdf` (SHA-256 `c39f96f181a2fc97c989def5390389c9be7d053e4e2f9efe4e33ed89e2bde273`) at **`2026-12-23 01:56:12 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `4763c7abfb499eb9be70d58c7c9af396f01411f88e52ec679b76c6ec87eb32d2`) — **Pending Bitcoin confirmation — submitted 2026-12-23 01:56 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `four_orbifold_ricci_scalar_v2_frozen.pdf.ots` certifies `four_orbifold_ricci_scalar_v2_frozen.pdf` (SHA-256 `c39f96f181a2fc97c989def5390389c9be7d053e4e2f9efe4e33ed89e2bde273`) — **Pending Bitcoin confirmation — submitted 2026-12-23 01:56 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25548862
- **GitHub:** https://github.com/david44hello/paper_four-orbifold-ricci-scalar/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25548862`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_four-orbifold-ricci-scalar/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_four-orbifold-ricci-scalar`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `four_orbifold_ricci_scalar_v2_frozen.pdf` and `four_orbifold_ricci_scalar_v2_frozen.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
