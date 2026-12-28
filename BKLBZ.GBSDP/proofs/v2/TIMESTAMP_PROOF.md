# Cryptographic Timestamp Proof — paper_3d-quartic-field-boundary-trace (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_3d-quartic-field-boundary-trace (v2)`
- **Proof Package Generated:** `2026-12-28 00:31:11 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `b4b8fed53de8d017fc410d488a09d1cfde0feb5d780e15a32971bb00dbbb1784`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 00:31:05 UTC** (signed by DigiCert, serial `0xEAC46EF065BB87F67FA9EAE5BFED5CB2`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 00:31 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `3d_quartic_field_boundary_trace_v2.pdf` | 506,041 | `9e34cbb89e9f2c06c30dd487f3f280a5917f5235c0f629c3c88d65b6750d12a1` |
| `3d_quartic_field_boundary_trace_v2.tex` | 99,322 | `0eab4b6431c62fa8a5ad4ca20642dad8b9b5982b01126c11b9ade5b1a014ed3a` |
| `3d_quartic_field_boundary_trace_v2_source.zip` | 35,240 | `478cea600f0001aac80229a147a2a3d6e09890ceeb353d144b44ec2f54310582` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `b4b8fed53de8d017fc410d488a09d1cfde0feb5d780e15a32971bb00dbbb1784`) at **`2026-12-28 00:31:05 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `3d_quartic_field_boundary_trace_v2.pdf.tsr` certifies `3d_quartic_field_boundary_trace_v2.pdf` (SHA-256 `9e34cbb89e9f2c06c30dd487f3f280a5917f5235c0f629c3c88d65b6750d12a1`) at **`2026-12-28 00:31:05 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `b4b8fed53de8d017fc410d488a09d1cfde0feb5d780e15a32971bb00dbbb1784`) — **Pending Bitcoin confirmation — submitted 2026-12-28 00:31 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `3d_quartic_field_boundary_trace_v2.pdf.ots` certifies `3d_quartic_field_boundary_trace_v2.pdf` (SHA-256 `9e34cbb89e9f2c06c30dd487f3f280a5917f5235c0f629c3c88d65b6750d12a1`) — **Pending Bitcoin confirmation — submitted 2026-12-28 00:31 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25701027
- **GitHub:** https://github.com/david44hello/paper_3d-quartic-field-boundary-trace/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25701027`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_3d-quartic-field-boundary-trace/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_3d-quartic-field-boundary-trace`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_3d-quartic-field-boundary-trace (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `3d_quartic_field_boundary_trace_v2.pdf` and `3d_quartic_field_boundary_trace_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
