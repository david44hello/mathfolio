# Cryptographic Timestamp Proof — paper_pipe_flow_nonlinear_stability (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_pipe_flow_nonlinear_stability (v1)`
- **Proof Package Generated:** `2027-01-01 03:45:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a05e2d8fd1ec487085dc03dc5791ff536f2d4aa0f034130ba665e6ed05570fa6`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 03:45:07 UTC** (signed by DigiCert, serial `0x109BC2A8BA2397B1A4D4058C689E6EAB`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 03:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `pipe_flow_nonlinear_stability_v1.pdf` | 1,044,630 | `fc86e89309587e51c037c8965752aa3efeffb1a5e49538ebd752433b2e3c7c22` |
| `pipe_flow_nonlinear_stability_v1.tex` | 302,517 | `82cae524fae02968652e207a5c5114fb6203541614af59eda6223659a462a1f2` |
| `pipe_flow_nonlinear_stability_v1_source.zip` | 100,159 | `2141c7f272c155d3d0b1ec74f36dcb20b07db20cc883818f772e1f2c4c022bc6` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a05e2d8fd1ec487085dc03dc5791ff536f2d4aa0f034130ba665e6ed05570fa6`) at **`2027-01-01 03:45:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `pipe_flow_nonlinear_stability_v1.pdf.tsr` certifies `pipe_flow_nonlinear_stability_v1.pdf` (SHA-256 `fc86e89309587e51c037c8965752aa3efeffb1a5e49538ebd752433b2e3c7c22`) at **`2027-01-01 03:45:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a05e2d8fd1ec487085dc03dc5791ff536f2d4aa0f034130ba665e6ed05570fa6`) — **Pending Bitcoin confirmation — submitted 2027-01-01 03:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `pipe_flow_nonlinear_stability_v1.pdf.ots` certifies `pipe_flow_nonlinear_stability_v1.pdf` (SHA-256 `fc86e89309587e51c037c8965752aa3efeffb1a5e49538ebd752433b2e3c7c22`) — **Pending Bitcoin confirmation — submitted 2027-01-01 03:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25857130
- **GitHub:** https://github.com/david44hello/paper_pipe_flow_nonlinear_stability/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25857130`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_pipe_flow_nonlinear_stability/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_pipe_flow_nonlinear_stability`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_pipe_flow_nonlinear_stability (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `pipe_flow_nonlinear_stability_v1.pdf` and `pipe_flow_nonlinear_stability_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
