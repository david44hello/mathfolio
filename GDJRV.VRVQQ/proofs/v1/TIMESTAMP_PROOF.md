# Cryptographic Timestamp Proof — paper_sloshing_laws (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_sloshing_laws (v1)`
- **Proof Package Generated:** `2026-12-29 21:50:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `1bdad8f39a2b34ac490c54b8daa006e40c16b3eb895df15e3c120014640ce412`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 21:50:10 UTC** (signed by DigiCert, serial `0x82AAA30A1284ED0C3247F730C992E026`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 21:50 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `sloshing_laws_v1.pdf` | 910,867 | `5fbe470607ce9860d19ff72d1d3a56b23ec4de00292ccee059d996101ca1da22` |
| `sloshing_laws_v1.tex` | 186,562 | `4280d561618cdf6020f65036cbc44a1172c296867fda28c7bd3975852501b992` |
| `sloshing_laws_v1_source.zip` | 245,734 | `62039c871e784418e03ae726ba02b7a4790f1fb236b9c5e83a6ac49efb44525b` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `1bdad8f39a2b34ac490c54b8daa006e40c16b3eb895df15e3c120014640ce412`) at **`2026-12-29 21:50:10 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `sloshing_laws_v1.pdf.tsr` certifies `sloshing_laws_v1.pdf` (SHA-256 `5fbe470607ce9860d19ff72d1d3a56b23ec4de00292ccee059d996101ca1da22`) at **`2026-12-29 21:50:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `1bdad8f39a2b34ac490c54b8daa006e40c16b3eb895df15e3c120014640ce412`) — **Pending Bitcoin confirmation — submitted 2026-12-29 21:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `sloshing_laws_v1.pdf.ots` certifies `sloshing_laws_v1.pdf` (SHA-256 `5fbe470607ce9860d19ff72d1d3a56b23ec4de00292ccee059d996101ca1da22`) — **Pending Bitcoin confirmation — submitted 2026-12-29 21:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25769720
- **GitHub:** https://github.com/david44hello/paper_sloshing_laws/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25769720`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_sloshing_laws/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_sloshing_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_sloshing_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `sloshing_laws_v1.pdf` and `sloshing_laws_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
