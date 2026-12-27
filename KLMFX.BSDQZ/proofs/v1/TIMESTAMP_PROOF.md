# Cryptographic Timestamp Proof — paper_lp_subspaces_slicing_constant (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_lp_subspaces_slicing_constant (v1)`
- **Proof Package Generated:** `2026-12-27 12:51:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `9ddf72086e2ed18d804945abc66b874a62531ec753e000e4c149b3c4375eb16a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 12:51:08 UTC** (signed by DigiCert, serial `0x41D51EFB9AF2CD2C21E7CA36BFDAF57B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 12:51 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `lp_subspaces_slicing_constant_v1.pdf` | 473,571 | `a6d3602d676336d8b70fe0eb839d5e4f4fbe7fdd95f6423c686709f6938c7fed` |
| `lp_subspaces_slicing_constant_v1.tex` | 40,188 | `942c59f112c33d076e1441249f101daf84cc3934c14e66f27bff57ddee970952` |
| `lp_subspaces_slicing_constant_v1_source.zip` | 16,144 | `100aae6c323b67988b77dcd913124361f18c4f2b54207f83be91213ce3e4e62a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `9ddf72086e2ed18d804945abc66b874a62531ec753e000e4c149b3c4375eb16a`) at **`2026-12-27 12:51:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `lp_subspaces_slicing_constant_v1.pdf.tsr` certifies `lp_subspaces_slicing_constant_v1.pdf` (SHA-256 `a6d3602d676336d8b70fe0eb839d5e4f4fbe7fdd95f6423c686709f6938c7fed`) at **`2026-12-27 12:51:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `9ddf72086e2ed18d804945abc66b874a62531ec753e000e4c149b3c4375eb16a`) — **Pending Bitcoin confirmation — submitted 2026-12-27 12:51 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `lp_subspaces_slicing_constant_v1.pdf.ots` certifies `lp_subspaces_slicing_constant_v1.pdf` (SHA-256 `a6d3602d676336d8b70fe0eb839d5e4f4fbe7fdd95f6423c686709f6938c7fed`) — **Pending Bitcoin confirmation — submitted 2026-12-27 12:51 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25686558
- **GitHub:** https://github.com/david44hello/paper_lp_subspaces_slicing_constant/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25686558`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_lp_subspaces_slicing_constant/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_lp_subspaces_slicing_constant`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_lp_subspaces_slicing_constant (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `lp_subspaces_slicing_constant_v1.pdf` and `lp_subspaces_slicing_constant_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
