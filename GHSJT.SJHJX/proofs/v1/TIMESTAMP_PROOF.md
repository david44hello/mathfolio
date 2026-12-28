# Cryptographic Timestamp Proof — paper_illumination_volume_bound_ellipsoids (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_illumination_volume_bound_ellipsoids (v1)`
- **Proof Package Generated:** `2026-12-28 09:00:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `b0685041e7eff47df58cf3cf354709a12bb7e8ba892496be7746a93b5f49832d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 09:00:06 UTC** (signed by DigiCert, serial `0xACF71119E83A96BEAB356745C373744D`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 09:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `illumination_volume_bound_ellipsoids_v1.pdf` | 468,606 | `353927b601ae0ac9dd8117d7c5704e39f5e7ebe5c2f0929b9f284013e66954f1` |
| `illumination_volume_bound_ellipsoids_v1.tex` | 66,071 | `993d8ada77fcb3e4aa45ece86c8711f3e48a119e013424636953843310f7f996` |
| `illumination_volume_bound_ellipsoids_v1_source.zip` | 24,858 | `525995509a69c7b52ac8134b790155afca8e3b8eeb2e62e2f1cd1f9428f2e645` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `b0685041e7eff47df58cf3cf354709a12bb7e8ba892496be7746a93b5f49832d`) at **`2026-12-28 09:00:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `illumination_volume_bound_ellipsoids_v1.pdf.tsr` certifies `illumination_volume_bound_ellipsoids_v1.pdf` (SHA-256 `353927b601ae0ac9dd8117d7c5704e39f5e7ebe5c2f0929b9f284013e66954f1`) at **`2026-12-28 09:00:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `b0685041e7eff47df58cf3cf354709a12bb7e8ba892496be7746a93b5f49832d`) — **Pending Bitcoin confirmation — submitted 2026-12-28 09:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `illumination_volume_bound_ellipsoids_v1.pdf.ots` certifies `illumination_volume_bound_ellipsoids_v1.pdf` (SHA-256 `353927b601ae0ac9dd8117d7c5704e39f5e7ebe5c2f0929b9f284013e66954f1`) — **Pending Bitcoin confirmation — submitted 2026-12-28 09:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25710556
- **GitHub:** https://github.com/david44hello/paper_illumination_volume_bound_ellipsoids/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25710556`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_illumination_volume_bound_ellipsoids/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_illumination_volume_bound_ellipsoids`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `illumination_volume_bound_ellipsoids_v1.pdf` and `illumination_volume_bound_ellipsoids_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
