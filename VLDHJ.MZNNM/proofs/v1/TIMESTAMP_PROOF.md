# Cryptographic Timestamp Proof — paper_radiative_conductive_five_laws (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_radiative_conductive_five_laws (v1)`
- **Proof Package Generated:** `2026-12-29 18:42:01 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `b211e2a8bdacbc05172b1e815a2cf0cd60f537e568eb25dbfc6630d3de0bb7d9`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 18:41:55 UTC** (signed by DigiCert, serial `0xB10B8C0C2EF8B1907AF96B1601BA08F8`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 18:41 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `radiative_conductive_five_laws_v1.pdf` | 892,133 | `56765aaea0b44043c063d81a847312d152c96f07ef7e94b3a1ea3abf6c3c643f` |
| `radiative_conductive_five_laws_v1.tex` | 184,034 | `c027e28979ef927411409c74230d6846df43ecf0595e1851e133d2063c834a5c` |
| `radiative_conductive_five_laws_v1_source.zip` | 198,824 | `62c07b433ab80fc19fb9f9d68659012639def1241bfb6f99220cb53784fdc752` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `b211e2a8bdacbc05172b1e815a2cf0cd60f537e568eb25dbfc6630d3de0bb7d9`) at **`2026-12-29 18:41:55 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `radiative_conductive_five_laws_v1.pdf.tsr` certifies `radiative_conductive_five_laws_v1.pdf` (SHA-256 `56765aaea0b44043c063d81a847312d152c96f07ef7e94b3a1ea3abf6c3c643f`) at **`2026-12-29 18:41:55 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `b211e2a8bdacbc05172b1e815a2cf0cd60f537e568eb25dbfc6630d3de0bb7d9`) — **Pending Bitcoin confirmation — submitted 2026-12-29 18:41 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `radiative_conductive_five_laws_v1.pdf.ots` certifies `radiative_conductive_five_laws_v1.pdf` (SHA-256 `56765aaea0b44043c063d81a847312d152c96f07ef7e94b3a1ea3abf6c3c643f`) — **Pending Bitcoin confirmation — submitted 2026-12-29 18:41 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25765025
- **GitHub:** https://github.com/david44hello/paper_radiative_conductive_five_laws/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25765025`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_radiative_conductive_five_laws/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_radiative_conductive_five_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_radiative_conductive_five_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `radiative_conductive_five_laws_v1.pdf` and `radiative_conductive_five_laws_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
