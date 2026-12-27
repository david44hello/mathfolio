# Cryptographic Timestamp Proof — paper_pipe_flow_energy_growth (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_pipe_flow_energy_growth (v2)`
- **Proof Package Generated:** `2026-12-27 10:05:28 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `7dc9ece3ce6e70d13703e018046e6f307259075f2e63c2d2648b726475a808e0`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 10:05:22 UTC** (signed by DigiCert, serial `0x72686A06A92C7FDF0F08D293773FB444`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 10:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `pipe_flow_energy_growth_v2.pdf` | 457,790 | `572899b92ab4564755146173eb014d88f4102857f5059b382c7578629942389a` |
| `pipe_flow_energy_growth_v2.tex` | 56,642 | `a43dd9a433eafd731c9c07df0169985940787e897c8199bf3eb9e8efb3887129` |
| `pipe_flow_energy_growth_v2_source.zip` | 21,687 | `c295a32586dda2c744ecbc4a36cd4409ff6f4b13664256c8b686949b448e4257` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `7dc9ece3ce6e70d13703e018046e6f307259075f2e63c2d2648b726475a808e0`) at **`2026-12-27 10:05:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `pipe_flow_energy_growth_v2.pdf.tsr` certifies `pipe_flow_energy_growth_v2.pdf` (SHA-256 `572899b92ab4564755146173eb014d88f4102857f5059b382c7578629942389a`) at **`2026-12-27 10:05:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `7dc9ece3ce6e70d13703e018046e6f307259075f2e63c2d2648b726475a808e0`) — **Pending Bitcoin confirmation — submitted 2026-12-27 10:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `pipe_flow_energy_growth_v2.pdf.ots` certifies `pipe_flow_energy_growth_v2.pdf` (SHA-256 `572899b92ab4564755146173eb014d88f4102857f5059b382c7578629942389a`) — **Pending Bitcoin confirmation — submitted 2026-12-27 10:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25682286
- **GitHub:** https://github.com/david44hello/paper_pipe_flow_energy_growth/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25682286`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_pipe_flow_energy_growth/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_pipe_flow_energy_growth`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `pipe_flow_energy_growth_v2.pdf` and `pipe_flow_energy_growth_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
