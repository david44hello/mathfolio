# Cryptographic Timestamp Proof — paper_free_boundary_minimal_hypersurfaces (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_free_boundary_minimal_hypersurfaces (v2)`
- **Proof Package Generated:** `2027-01-02 04:55:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `45b51c3e3bd42db5d994d4a71333f0b470f05235bc3f1439be9e90eaa5dd3bf9`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 04:55:08 UTC** (signed by DigiCert, serial `0x0652A232400C554BA96CB26B01D50B69`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 04:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `free_boundary_minimal_hypersurfaces_v2.pdf` | 1,850,891 | `87d9b7d8b1602115b526f4988c4a24c0b94e2b6cd5351d667fc84245e608fd3d` |
| `free_boundary_minimal_hypersurfaces_v2.tex` | 758,364 | `e1250a555fa4d23d07060af88fc7fc56ad3c4d7dd9715d953eb1d9431bee3f6a` |
| `free_boundary_minimal_hypersurfaces_v2_source.zip` | 357,530 | `d7d62cbba9396097a17e6c315e9adeaea47dca633dffdb7506f6981ff6b545cb` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `45b51c3e3bd42db5d994d4a71333f0b470f05235bc3f1439be9e90eaa5dd3bf9`) at **`2027-01-02 04:55:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `free_boundary_minimal_hypersurfaces_v2.pdf.tsr` certifies `free_boundary_minimal_hypersurfaces_v2.pdf` (SHA-256 `87d9b7d8b1602115b526f4988c4a24c0b94e2b6cd5351d667fc84245e608fd3d`) at **`2027-01-02 04:55:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `45b51c3e3bd42db5d994d4a71333f0b470f05235bc3f1439be9e90eaa5dd3bf9`) — **Pending Bitcoin confirmation — submitted 2027-01-02 04:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `free_boundary_minimal_hypersurfaces_v2.pdf.ots` certifies `free_boundary_minimal_hypersurfaces_v2.pdf` (SHA-256 `87d9b7d8b1602115b526f4988c4a24c0b94e2b6cd5351d667fc84245e608fd3d`) — **Pending Bitcoin confirmation — submitted 2027-01-02 04:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25888987
- **GitHub:** https://github.com/david44hello/paper_free_boundary_minimal_hypersurfaces/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25888987`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_free_boundary_minimal_hypersurfaces/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_free_boundary_minimal_hypersurfaces`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_free_boundary_minimal_hypersurfaces (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `free_boundary_minimal_hypersurfaces_v2.pdf` and `free_boundary_minimal_hypersurfaces_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
