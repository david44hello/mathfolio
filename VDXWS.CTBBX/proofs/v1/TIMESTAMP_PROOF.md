# Cryptographic Timestamp Proof — paper_ellipsoid_caustics_liouville_cut_loci (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_ellipsoid_caustics_liouville_cut_loci (v1)`
- **Proof Package Generated:** `2026-12-29 22:20:10 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `06c5a9eea91422e40e7be0341d665327599cd40b43a2b6b31842f39029bd4212`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 22:20:08 UTC** (signed by DigiCert, serial `0x84E2ACFA7DD5170ABC1635EE8E1D774D`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 22:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `ellipsoid_caustics_liouville_cut_loci_v1.pdf` | 447,483 | `19ab9350920e3e41df6b707e6537e7505dfe6f285b777c5ef313c7c81ef6a57a` |
| `ellipsoid_caustics_liouville_cut_loci_v1.tex` | 50,518 | `4b653b52ba7f96a0773c76e69bbc51d0af23ccccf4c4923c89da6a39b0eb8f4e` |
| `ellipsoid_caustics_liouville_cut_loci_v1_source.zip` | 18,821 | `9dab50f86c0c74b37002931266cf9fbfb24688e1530e884baa45f51e9e8b4508` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `06c5a9eea91422e40e7be0341d665327599cd40b43a2b6b31842f39029bd4212`) at **`2026-12-29 22:20:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `ellipsoid_caustics_liouville_cut_loci_v1.pdf.tsr` certifies `ellipsoid_caustics_liouville_cut_loci_v1.pdf` (SHA-256 `19ab9350920e3e41df6b707e6537e7505dfe6f285b777c5ef313c7c81ef6a57a`) at **`2026-12-29 22:20:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `06c5a9eea91422e40e7be0341d665327599cd40b43a2b6b31842f39029bd4212`) — **Pending Bitcoin confirmation — submitted 2026-12-29 22:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `ellipsoid_caustics_liouville_cut_loci_v1.pdf.ots` certifies `ellipsoid_caustics_liouville_cut_loci_v1.pdf` (SHA-256 `19ab9350920e3e41df6b707e6537e7505dfe6f285b777c5ef313c7c81ef6a57a`) — **Pending Bitcoin confirmation — submitted 2026-12-29 22:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25770156
- **GitHub:** https://github.com/david44hello/paper_ellipsoid_caustics_liouville_cut_loci/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25770156`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_ellipsoid_caustics_liouville_cut_loci/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_ellipsoid_caustics_liouville_cut_loci`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `ellipsoid_caustics_liouville_cut_loci_v1.pdf` and `ellipsoid_caustics_liouville_cut_loci_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
