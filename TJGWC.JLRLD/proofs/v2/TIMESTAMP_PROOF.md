# Cryptographic Timestamp Proof — paper_ultrathin_charged_wires (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_ultrathin_charged_wires (v2)`
- **Proof Package Generated:** `2026-12-29 03:06:47 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `72e100971f5051e547f2f19bf8ea4382aedb601389b36da45dda324586612355`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 03:06:41 UTC** (signed by DigiCert, serial `0x4BF1A4766368511DE6888BF4D5CA8763`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 03:06 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `ultrathin_charged_wires_v2.pdf` | 1,002,710 | `980eefe5d8c39427f4648a05b44a419810fa5c871536420e4095c7804ef779ae` |
| `ultrathin_charged_wires_v2.tex` | 184,479 | `302d5a85f9a1089b802f16717e19fea80f3a61c3826eae3322c2edfed830cc31` |
| `ultrathin_charged_wires_v2_source.zip` | 196,226 | `48dd514e7a98ff6d6a27a7f0dbc36b634e0967d6e6de698d2f43b11cc9f7f78e` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `72e100971f5051e547f2f19bf8ea4382aedb601389b36da45dda324586612355`) at **`2026-12-29 03:06:41 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `ultrathin_charged_wires_v2.pdf.tsr` certifies `ultrathin_charged_wires_v2.pdf` (SHA-256 `980eefe5d8c39427f4648a05b44a419810fa5c871536420e4095c7804ef779ae`) at **`2026-12-29 03:06:41 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `72e100971f5051e547f2f19bf8ea4382aedb601389b36da45dda324586612355`) — **Pending Bitcoin confirmation — submitted 2026-12-29 03:06 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `ultrathin_charged_wires_v2.pdf.ots` certifies `ultrathin_charged_wires_v2.pdf` (SHA-256 `980eefe5d8c39427f4648a05b44a419810fa5c871536420e4095c7804ef779ae`) — **Pending Bitcoin confirmation — submitted 2026-12-29 03:06 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25736332
- **GitHub:** https://github.com/david44hello/paper_ultrathin_charged_wires/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25736332`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_ultrathin_charged_wires/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_ultrathin_charged_wires`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_ultrathin_charged_wires (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `ultrathin_charged_wires_v2.pdf` and `ultrathin_charged_wires_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
