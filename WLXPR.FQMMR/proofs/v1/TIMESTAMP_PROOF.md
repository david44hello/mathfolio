# Cryptographic Timestamp Proof — paper_graphical_zonotopes_girth_triangles (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_graphical_zonotopes_girth_triangles (v1)`
- **Proof Package Generated:** `2026-12-27 18:30:52 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `ffba35a9a7109f139508dba4f0ad411f99b7c8e9d3f97eed7df8f9d744f726a9`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 18:30:46 UTC** (signed by DigiCert, serial `0x9B17A4997F68D2D7768CAF64568947B3`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 18:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `graphical_zonotopes_girth_triangles_v1.pdf` | 584,223 | `c67226b3962e27d297e52a62a595fcd2652bc34c94ffecfcb79cfb1c9e5956a9` |
| `graphical_zonotopes_girth_triangles_v1.tex` | 113,660 | `06b7bff5d49a36e54896ebeb33243e8b60c941f467af8956eed2949f79dade55` |
| `graphical_zonotopes_girth_triangles_v1_source.zip` | 42,481 | `1320bbb18a7b8c8f9e7524544a29f6d4a1dbdb2bf0a05a693fe0c4726c959189` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `ffba35a9a7109f139508dba4f0ad411f99b7c8e9d3f97eed7df8f9d744f726a9`) at **`2026-12-27 18:30:46 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `graphical_zonotopes_girth_triangles_v1.pdf.tsr` certifies `graphical_zonotopes_girth_triangles_v1.pdf` (SHA-256 `c67226b3962e27d297e52a62a595fcd2652bc34c94ffecfcb79cfb1c9e5956a9`) at **`2026-12-27 18:30:46 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `ffba35a9a7109f139508dba4f0ad411f99b7c8e9d3f97eed7df8f9d744f726a9`) — **Pending Bitcoin confirmation — submitted 2026-12-27 18:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `graphical_zonotopes_girth_triangles_v1.pdf.ots` certifies `graphical_zonotopes_girth_triangles_v1.pdf` (SHA-256 `c67226b3962e27d297e52a62a595fcd2652bc34c94ffecfcb79cfb1c9e5956a9`) — **Pending Bitcoin confirmation — submitted 2026-12-27 18:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25694141
- **GitHub:** https://github.com/david44hello/paper_graphical_zonotopes_girth_triangles/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25694141`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_graphical_zonotopes_girth_triangles/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_graphical_zonotopes_girth_triangles`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_graphical_zonotopes_girth_triangles (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `graphical_zonotopes_girth_triangles_v1.pdf` and `graphical_zonotopes_girth_triangles_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
