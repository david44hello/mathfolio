# Cryptographic Timestamp Proof — paper_polyhedral_billiards_weak_mixing (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_polyhedral_billiards_weak_mixing (v3)`
- **Proof Package Generated:** `2026-12-28 23:30:37 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `7fd541e48382df778bacb0e170b04477428ad83869203284bc684280bcb7b24b`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 23:30:31 UTC** (signed by DigiCert, serial `0x9C426541EE8C32089C1C1122366D26EC`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 23:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `polyhedral_billiards_weak_mixing_v3.pdf` | 1,286,522 | `132e97bca7956c13ca116525d49be24dd1a8ee0cb251b2b14f8b874a15edc883` |
| `polyhedral_billiards_weak_mixing_v3.tex` | 251,835 | `dcbbc6ddf081d03343db5cc01a3c50fb0d942c43955bb185d39b101543a39449` |
| `polyhedral_billiards_weak_mixing_v3_source.zip` | 1,303,321 | `00cd218b4f530439d4066cc4c4c247783666e4ba39e6fa8ee470299e171ec324` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `7fd541e48382df778bacb0e170b04477428ad83869203284bc684280bcb7b24b`) at **`2026-12-28 23:30:31 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `polyhedral_billiards_weak_mixing_v3.pdf.tsr` certifies `polyhedral_billiards_weak_mixing_v3.pdf` (SHA-256 `132e97bca7956c13ca116525d49be24dd1a8ee0cb251b2b14f8b874a15edc883`) at **`2026-12-28 23:30:31 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `7fd541e48382df778bacb0e170b04477428ad83869203284bc684280bcb7b24b`) — **Pending Bitcoin confirmation — submitted 2026-12-28 23:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `polyhedral_billiards_weak_mixing_v3.pdf.ots` certifies `polyhedral_billiards_weak_mixing_v3.pdf` (SHA-256 `132e97bca7956c13ca116525d49be24dd1a8ee0cb251b2b14f8b874a15edc883`) — **Pending Bitcoin confirmation — submitted 2026-12-28 23:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25732659
- **GitHub:** https://github.com/david44hello/paper_polyhedral_billiards_weak_mixing/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25732659`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_polyhedral_billiards_weak_mixing/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_polyhedral_billiards_weak_mixing`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_polyhedral_billiards_weak_mixing (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `polyhedral_billiards_weak_mixing_v3.pdf` and `polyhedral_billiards_weak_mixing_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
