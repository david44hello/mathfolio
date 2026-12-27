# Cryptographic Timestamp Proof — paper_dirichlet_eigenvalue_multiplicity_minimizers (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_dirichlet_eigenvalue_multiplicity_minimizers (v1)`
- **Proof Package Generated:** `2026-12-27 08:35:32 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `cca806a72cc9af054f115f80e034c112534dd831b1af5709b8864aca9c02cb23`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 08:35:25 UTC** (signed by DigiCert, serial `0xECB696D2FBB3D22CE99282F90075B8CA`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 08:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `dirichlet_eigenvalue_multiplicity_minimizers_v1.pdf` | 403,380 | `712b8730333f05fd378dc08e76d070ff8e612fe08903768ff245c1ef2998cdb6` |
| `dirichlet_eigenvalue_multiplicity_minimizers_v1.tex` | 39,258 | `72735533d3cc221ed3bb0f3f7b26b9b177cef0a824cf1ae2032242af2dfaeb58` |
| `dirichlet_eigenvalue_multiplicity_minimizers_v1_source.zip` | 14,705 | `28020fb2080af31aeace53a2afc06ab1b693670ae8a788f00073353557d5a6bb` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `cca806a72cc9af054f115f80e034c112534dd831b1af5709b8864aca9c02cb23`) at **`2026-12-27 08:35:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `dirichlet_eigenvalue_multiplicity_minimizers_v1.pdf.tsr` certifies `dirichlet_eigenvalue_multiplicity_minimizers_v1.pdf` (SHA-256 `712b8730333f05fd378dc08e76d070ff8e612fe08903768ff245c1ef2998cdb6`) at **`2026-12-27 08:35:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `cca806a72cc9af054f115f80e034c112534dd831b1af5709b8864aca9c02cb23`) — **Pending Bitcoin confirmation — submitted 2026-12-27 08:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `dirichlet_eigenvalue_multiplicity_minimizers_v1.pdf.ots` certifies `dirichlet_eigenvalue_multiplicity_minimizers_v1.pdf` (SHA-256 `712b8730333f05fd378dc08e76d070ff8e612fe08903768ff245c1ef2998cdb6`) — **Pending Bitcoin confirmation — submitted 2026-12-27 08:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25679836
- **GitHub:** https://github.com/david44hello/paper_dirichlet_eigenvalue_multiplicity_minimizers/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25679836`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_dirichlet_eigenvalue_multiplicity_minimizers/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_dirichlet_eigenvalue_multiplicity_minimizers`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `dirichlet_eigenvalue_multiplicity_minimizers_v1.pdf` and `dirichlet_eigenvalue_multiplicity_minimizers_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
