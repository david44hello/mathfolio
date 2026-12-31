# Cryptographic Timestamp Proof — paper_carlsson_rank_conjecture_schubert_minor_sieve (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_carlsson_rank_conjecture_schubert_minor_sieve (v1)`
- **Proof Package Generated:** `2026-12-31 17:05:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `ff0598c6a993fb428170f6fd37bd7966020b42b6edd86c06f1e2505a1e0d2519`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 17:05:06 UTC** (signed by DigiCert, serial `0x19FF509311836CCD6628263B95A8DD31`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 17:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `carlsson_rank_conjecture_schubert_minor_sieve_v1.pdf` | 667,257 | `bf74c97cbbc455fca2fcca35b1d28be690f58bae8699927844e4af2ea485b8d8` |
| `carlsson_rank_conjecture_schubert_minor_sieve_v1.tex` | 130,253 | `93af3ba3a6f7e5281e1a1cf29281481bafadc8f6bf1f8998f56c965631fe0dc0` |
| `carlsson_rank_conjecture_schubert_minor_sieve_v1_source.zip` | 35,564 | `e3a2acda24e4572ffdeb43e039ef74dfe7d31f2db52cc7c810e32349b4ccb4a8` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `ff0598c6a993fb428170f6fd37bd7966020b42b6edd86c06f1e2505a1e0d2519`) at **`2026-12-31 17:05:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `carlsson_rank_conjecture_schubert_minor_sieve_v1.pdf.tsr` certifies `carlsson_rank_conjecture_schubert_minor_sieve_v1.pdf` (SHA-256 `bf74c97cbbc455fca2fcca35b1d28be690f58bae8699927844e4af2ea485b8d8`) at **`2026-12-31 17:05:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `ff0598c6a993fb428170f6fd37bd7966020b42b6edd86c06f1e2505a1e0d2519`) — **Pending Bitcoin confirmation — submitted 2026-12-31 17:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `carlsson_rank_conjecture_schubert_minor_sieve_v1.pdf.ots` certifies `carlsson_rank_conjecture_schubert_minor_sieve_v1.pdf` (SHA-256 `bf74c97cbbc455fca2fcca35b1d28be690f58bae8699927844e4af2ea485b8d8`) — **Pending Bitcoin confirmation — submitted 2026-12-31 17:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25840840
- **GitHub:** https://github.com/david44hello/paper_carlsson_rank_conjecture_schubert_minor_sieve/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25840840`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_carlsson_rank_conjecture_schubert_minor_sieve/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_carlsson_rank_conjecture_schubert_minor_sieve`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_carlsson_rank_conjecture_schubert_minor_sieve (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `carlsson_rank_conjecture_schubert_minor_sieve_v1.pdf` and `carlsson_rank_conjecture_schubert_minor_sieve_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
