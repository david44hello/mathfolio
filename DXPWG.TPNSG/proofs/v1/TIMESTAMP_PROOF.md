# Cryptographic Timestamp Proof — paper_twist_band_integrability (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_twist_band_integrability (v1)`
- **Proof Package Generated:** `2026-12-29 22:00:08 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `2fcf776c3299558ec9521e7d61c0aef76cc83eb7d89807a1749227f2d10010fd`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 22:00:06 UTC** (signed by DigiCert, serial `0x2AA791CF29750EAA1342119EC5F642B5`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 22:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `twist_band_integrability_v1.pdf` | 464,192 | `fae34fdfbd1fbfb0bd553e06c2e2d90e19fe47696526514cc102d22c3f62f845` |
| `twist_band_integrability_v1.tex` | 68,653 | `2eab2cc990b9ccea849f8085a685ff1be53ecced0923cc0d7dd7c7844f6198ae` |
| `twist_band_integrability_v1_source.zip` | 25,375 | `b09cc02fe5b17f1826708fe02047b709158227747017d7cf022724f6a63e9e07` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `2fcf776c3299558ec9521e7d61c0aef76cc83eb7d89807a1749227f2d10010fd`) at **`2026-12-29 22:00:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `twist_band_integrability_v1.pdf.tsr` certifies `twist_band_integrability_v1.pdf` (SHA-256 `fae34fdfbd1fbfb0bd553e06c2e2d90e19fe47696526514cc102d22c3f62f845`) at **`2026-12-29 22:00:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `2fcf776c3299558ec9521e7d61c0aef76cc83eb7d89807a1749227f2d10010fd`) — **Pending Bitcoin confirmation — submitted 2026-12-29 22:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `twist_band_integrability_v1.pdf.ots` certifies `twist_band_integrability_v1.pdf` (SHA-256 `fae34fdfbd1fbfb0bd553e06c2e2d90e19fe47696526514cc102d22c3f62f845`) — **Pending Bitcoin confirmation — submitted 2026-12-29 22:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25770070
- **GitHub:** https://github.com/david44hello/paper_twist_band_integrability/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25770070`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_twist_band_integrability/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_twist_band_integrability`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `twist_band_integrability_v1.pdf` and `twist_band_integrability_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
