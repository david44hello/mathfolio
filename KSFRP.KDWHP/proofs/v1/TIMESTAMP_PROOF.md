# Cryptographic Timestamp Proof — paper_minimal_hypersurfaces_dimension_nine_and_higher (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_minimal_hypersurfaces_dimension_nine_and_higher (v1)`
- **Proof Package Generated:** `2026-12-27 04:26:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `dc3a852a800922a583b321e82a09d9eaaa520684c2584b7661f5027b72732bdc`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 04:26:11 UTC** (signed by DigiCert, serial `0x71D93F77818D2C02F16BD03CD2120958`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 04:26 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `minimal_hypersurfaces_dimension_nine_and_higher_v1.pdf` | 520,662 | `ea239384bfd9bdc16a89a15b7fdc935e2f4c5d24fd7ce96c3df0a5fe2207413e` |
| `minimal_hypersurfaces_dimension_nine_and_higher_v1.tex` | 126,537 | `97cf05bf2819437326c849e02afdcce7853875b959a31c9222faef26669e61d8` |
| `minimal_hypersurfaces_dimension_nine_and_higher_v1_source.zip` | 43,733 | `59e941c898f91c2826a43284dd4356e364538e46fc37f7ac7d8efb724aa14d81` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `dc3a852a800922a583b321e82a09d9eaaa520684c2584b7661f5027b72732bdc`) at **`2026-12-27 04:26:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `minimal_hypersurfaces_dimension_nine_and_higher_v1.pdf.tsr` certifies `minimal_hypersurfaces_dimension_nine_and_higher_v1.pdf` (SHA-256 `ea239384bfd9bdc16a89a15b7fdc935e2f4c5d24fd7ce96c3df0a5fe2207413e`) at **`2026-12-27 04:26:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `dc3a852a800922a583b321e82a09d9eaaa520684c2584b7661f5027b72732bdc`) — **Pending Bitcoin confirmation — submitted 2026-12-27 04:26 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `minimal_hypersurfaces_dimension_nine_and_higher_v1.pdf.ots` certifies `minimal_hypersurfaces_dimension_nine_and_higher_v1.pdf` (SHA-256 `ea239384bfd9bdc16a89a15b7fdc935e2f4c5d24fd7ce96c3df0a5fe2207413e`) — **Pending Bitcoin confirmation — submitted 2026-12-27 04:26 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `minimal_hypersurfaces_dimension_nine_and_higher_v1.pdf` and `minimal_hypersurfaces_dimension_nine_and_higher_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
