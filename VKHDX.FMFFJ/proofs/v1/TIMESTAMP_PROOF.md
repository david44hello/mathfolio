# Cryptographic Timestamp Proof — paper_billiard_algebraic_orbits (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_billiard_algebraic_orbits (v1)`
- **Proof Package Generated:** `2026-12-29 22:20:10 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `36f924bb18ad1d488e064841ceacede0057f6664ac6d43ba4d8cad97884408c9`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 22:20:08 UTC** (signed by DigiCert, serial `0x7E2BB9F733CD5771D792C15C320BFFAC`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 22:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `billiard_algebraic_orbits_v1.pdf` | 734,256 | `f4596b6548b2fb089158870722cf6c4bc88e9b0f110d066cab021a93010787d4` |
| `billiard_algebraic_orbits_v1.tex` | 239,515 | `048e507b791be486cbd688e31a6680c57216e495c72f1ad5f361260bbb47c660` |
| `billiard_algebraic_orbits_v1_source.zip` | 80,800 | `03634267101cc6a660664064a24694f9c50fd6cb4345f854ff8f25f34108f01d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `36f924bb18ad1d488e064841ceacede0057f6664ac6d43ba4d8cad97884408c9`) at **`2026-12-29 22:20:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `billiard_algebraic_orbits_v1.pdf.tsr` certifies `billiard_algebraic_orbits_v1.pdf` (SHA-256 `f4596b6548b2fb089158870722cf6c4bc88e9b0f110d066cab021a93010787d4`) at **`2026-12-29 22:20:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `36f924bb18ad1d488e064841ceacede0057f6664ac6d43ba4d8cad97884408c9`) — **Pending Bitcoin confirmation — submitted 2026-12-29 22:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `billiard_algebraic_orbits_v1.pdf.ots` certifies `billiard_algebraic_orbits_v1.pdf` (SHA-256 `f4596b6548b2fb089158870722cf6c4bc88e9b0f110d066cab021a93010787d4`) — **Pending Bitcoin confirmation — submitted 2026-12-29 22:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25769795
- **GitHub:** https://github.com/david44hello/paper_billiard_algebraic_orbits/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25769795`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_billiard_algebraic_orbits/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_billiard_algebraic_orbits`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `billiard_algebraic_orbits_v1.pdf` and `billiard_algebraic_orbits_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
