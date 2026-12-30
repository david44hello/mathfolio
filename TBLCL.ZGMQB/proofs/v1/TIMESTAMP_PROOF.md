# Cryptographic Timestamp Proof — paper_marked_length_failure_measures (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_marked_length_failure_measures (v1)`
- **Proof Package Generated:** `2026-12-30 23:10:08 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `f6e8407fbc1a99c3230c45170b26ef341b86f7f050fb8d7f582797d0001c5701`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 23:10:06 UTC** (signed by DigiCert, serial `0x14B610534E09216186C0AD50F316CA5B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 23:10 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `marked_length_failure_measures_v1.pdf` | 2,611,701 | `c8de54ee041330f08c862cdd6ae277e148f82dfee5896e342a4538ddeeabca00` |
| `marked_length_failure_measures_v1.tex` | 1,308,313 | `75d9f6263c0b079020e25ba31b88f108b973dc4fe055062c467fc7018ab26c0b` |
| `marked_length_failure_measures_v1_source.zip` | 434,412 | `a9bc3f1117dae5c23e45fcbde02cf9bbc3aa20129119f8e76091d3604436e87e` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `f6e8407fbc1a99c3230c45170b26ef341b86f7f050fb8d7f582797d0001c5701`) at **`2026-12-30 23:10:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `marked_length_failure_measures_v1.pdf.tsr` certifies `marked_length_failure_measures_v1.pdf` (SHA-256 `c8de54ee041330f08c862cdd6ae277e148f82dfee5896e342a4538ddeeabca00`) at **`2026-12-30 23:10:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `f6e8407fbc1a99c3230c45170b26ef341b86f7f050fb8d7f582797d0001c5701`) — **Pending Bitcoin confirmation — submitted 2026-12-30 23:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `marked_length_failure_measures_v1.pdf.ots` certifies `marked_length_failure_measures_v1.pdf` (SHA-256 `c8de54ee041330f08c862cdd6ae277e148f82dfee5896e342a4538ddeeabca00`) — **Pending Bitcoin confirmation — submitted 2026-12-30 23:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25811285
- **GitHub:** https://github.com/david44hello/paper_marked_length_failure_measures/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25811285`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_marked_length_failure_measures/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_marked_length_failure_measures`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `marked_length_failure_measures_v1.pdf` and `marked_length_failure_measures_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
