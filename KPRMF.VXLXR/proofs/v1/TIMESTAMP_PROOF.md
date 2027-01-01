# Cryptographic Timestamp Proof — paper_uniform_landau_fisher_contraction (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_uniform_landau_fisher_contraction (v1)`
- **Proof Package Generated:** `2027-01-01 05:25:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `90c8712a5a2810c6c097a3d999ac36e213daf3e064160c987960676aa8f0a044`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 05:25:06 UTC** (signed by DigiCert, serial `0x51FD9B75803FB98101940AA643161821`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 05:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `uniform_landau_fisher_contraction_v1.pdf` | 1,898,873 | `4ab47aa8c01e2fdb06258d7348398773c5163001ad805b4d33a74d50587ba9fd` |
| `uniform_landau_fisher_contraction_v1.tex` | 753,699 | `675221aec95b0b7e565b4b763fb0a772f2e9ab676fac5e912c43646002892261` |
| `uniform_landau_fisher_contraction_v1_source.zip` | 229,921 | `4498ee93ad7a9fa4184e34f584d5722839909637c40401a27f2a62c9d3e04819` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `90c8712a5a2810c6c097a3d999ac36e213daf3e064160c987960676aa8f0a044`) at **`2027-01-01 05:25:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `uniform_landau_fisher_contraction_v1.pdf.tsr` certifies `uniform_landau_fisher_contraction_v1.pdf` (SHA-256 `4ab47aa8c01e2fdb06258d7348398773c5163001ad805b4d33a74d50587ba9fd`) at **`2027-01-01 05:25:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `90c8712a5a2810c6c097a3d999ac36e213daf3e064160c987960676aa8f0a044`) — **Pending Bitcoin confirmation — submitted 2027-01-01 05:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `uniform_landau_fisher_contraction_v1.pdf.ots` certifies `uniform_landau_fisher_contraction_v1.pdf` (SHA-256 `4ab47aa8c01e2fdb06258d7348398773c5163001ad805b4d33a74d50587ba9fd`) — **Pending Bitcoin confirmation — submitted 2027-01-01 05:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25858444
- **GitHub:** https://github.com/david44hello/paper_uniform_landau_fisher_contraction/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25858444`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_uniform_landau_fisher_contraction/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_uniform_landau_fisher_contraction`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_uniform_landau_fisher_contraction (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `uniform_landau_fisher_contraction_v1.pdf` and `uniform_landau_fisher_contraction_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
