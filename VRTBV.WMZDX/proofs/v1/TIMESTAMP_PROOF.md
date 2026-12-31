# Cryptographic Timestamp Proof — paper_first_failure_commuting_ergodic_averages (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_first_failure_commuting_ergodic_averages (v1)`
- **Proof Package Generated:** `2026-12-30 23:00:08 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6408eb4277b3ec04e8e41997c1da23da5f4d263c08966d8c778d329ed01d48ae`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 23:00:06 UTC** (signed by DigiCert, serial `0x15417C4A1D87997FD1012B65C7B48453`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #982373 at 2026-12-30 23:09:42 UTC** (block hash `0000000000000000000049358b9c545d205cab2402355d1e168a3f709e12a475`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `first_failure_commuting_ergodic_averages_v1.pdf` | 1,581,878 | `38d1a2dc6da2c5d4c0b2fc677e3173758f04ebb57c0983b4b036229d476f9eaa` |
| `first_failure_commuting_ergodic_averages_v1.tex` | 729,543 | `4d641122b3706d2dd92bff884c90337717edcfac2896c6aaf05c956bf5875a4a` |
| `first_failure_commuting_ergodic_averages_v1_source.zip` | 236,427 | `e866628d7b1e626b6d04488290fbc699e5a0762c9fed83e9942e346f4ba4576b` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6408eb4277b3ec04e8e41997c1da23da5f4d263c08966d8c778d329ed01d48ae`) at **`2026-12-30 23:00:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `first_failure_commuting_ergodic_averages_v1.pdf.tsr` certifies `first_failure_commuting_ergodic_averages_v1.pdf` (SHA-256 `38d1a2dc6da2c5d4c0b2fc677e3173758f04ebb57c0983b4b036229d476f9eaa`) at **`2026-12-30 23:00:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6408eb4277b3ec04e8e41997c1da23da5f4d263c08966d8c778d329ed01d48ae`) — **Confirmed in Bitcoin block #982373 at `2026-12-30 23:09:42 UTC`** (block `0000000000000000000049358b9c545d205cab2402355d1e168a3f709e12a475`).
- **OpenTimestamps (`.ots`):** `first_failure_commuting_ergodic_averages_v1.pdf.ots` certifies `first_failure_commuting_ergodic_averages_v1.pdf` (SHA-256 `38d1a2dc6da2c5d4c0b2fc677e3173758f04ebb57c0983b4b036229d476f9eaa`) — **Confirmed in Bitcoin block #982373 at `2026-12-30 23:09:42 UTC`** (block `0000000000000000000049358b9c545d205cab2402355d1e168a3f709e12a475`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25811235
- **GitHub:** https://github.com/david44hello/paper_first_failure_commuting_ergodic_averages/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25811235`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_first_failure_commuting_ergodic_averages/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_first_failure_commuting_ergodic_averages`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `first_failure_commuting_ergodic_averages_v1.pdf` and `first_failure_commuting_ergodic_averages_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
