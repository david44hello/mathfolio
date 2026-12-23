# Cryptographic Timestamp Proof — paper_one-negative-eigenvalue-strongly-polynomial-equilibria (v4)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_one-negative-eigenvalue-strongly-polynomial-equilibria (v4)`
- **Proof Package Generated:** `2026-12-23 02:50:39 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3b40fbd9e62d86e70f09c6d86bd8813591f60e3c3018ae377df066626edcbbcb`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 02:50:33 UTC** (signed by DigiCert, serial `0x03D861F5E26E461CA0D9E267E8CB1DBF`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 02:50 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `one_negative_eigenvalue_strongly_polynomial_equilibria_v4.pdf` | 1,005,858 | `44b55cab4876bb3da85545e2123dc94ea6863a5b68a02a5c0d16d461dcff14a6` |
| `one_negative_eigenvalue_strongly_polynomial_equilibria_v4_source.zip` | 51,275 | `62d4e7234de9eaff0da8bd3366084d07c1c1d4b4a09a6a526c33be48c628e8d6` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3b40fbd9e62d86e70f09c6d86bd8813591f60e3c3018ae377df066626edcbbcb`) at **`2026-12-23 02:50:33 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `one_negative_eigenvalue_strongly_polynomial_equilibria_v4.pdf.tsr` certifies `one_negative_eigenvalue_strongly_polynomial_equilibria_v4.pdf` (SHA-256 `44b55cab4876bb3da85545e2123dc94ea6863a5b68a02a5c0d16d461dcff14a6`) at **`2026-12-23 02:50:33 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3b40fbd9e62d86e70f09c6d86bd8813591f60e3c3018ae377df066626edcbbcb`) — **Pending Bitcoin confirmation — submitted 2026-12-23 02:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `one_negative_eigenvalue_strongly_polynomial_equilibria_v4.pdf.ots` certifies `one_negative_eigenvalue_strongly_polynomial_equilibria_v4.pdf` (SHA-256 `44b55cab4876bb3da85545e2123dc94ea6863a5b68a02a5c0d16d461dcff14a6`) — **Pending Bitcoin confirmation — submitted 2026-12-23 02:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25549743
- **GitHub:** https://github.com/david44hello/paper_one-negative-eigenvalue-strongly-polynomial-equilibria/releases/tag/v4
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25549743`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_one-negative-eigenvalue-strongly-polynomial-equilibria/releases/tag/v4`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_one-negative-eigenvalue-strongly-polynomial-equilibria`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `one_negative_eigenvalue_strongly_polynomial_equilibria_v4.pdf` and `one_negative_eigenvalue_strongly_polynomial_equilibria_v4.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
