# Cryptographic Timestamp Proof — paper_siegel-weight-k-2 (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_siegel-weight-k-2 (v2)`
- **Proof Package Generated:** `2026-12-27 09:50:33 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `57777e5b5117c256373f0d9e33720df3731635aebd14d96ddcd29c1d57740e5a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 09:50:27 UTC** (signed by DigiCert, serial `0x2C5ED288ECE8A76B5790C9A06203E6A0`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 09:50 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `siegel_weight_k_2_v2.pdf` | 664,642 | `13afa6867897a0e63be8613e00c71eb78b818137dd0e731c06403f9031fc2a6a` |
| `siegel_weight_k_2_v2.tex` | 106,532 | `30d52e32b13d91e34be7e19e3fc73167ca0b2271a788ab76df3d7b57cb004916` |
| `siegel_weight_k_2_v2_source.zip` | 36,374 | `bde5abd3c2afa4310de3d9ca0229472b131dc0f08978f37691e4fe449a784bcb` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `57777e5b5117c256373f0d9e33720df3731635aebd14d96ddcd29c1d57740e5a`) at **`2026-12-27 09:50:27 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `siegel_weight_k_2_v2.pdf.tsr` certifies `siegel_weight_k_2_v2.pdf` (SHA-256 `13afa6867897a0e63be8613e00c71eb78b818137dd0e731c06403f9031fc2a6a`) at **`2026-12-27 09:50:27 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `57777e5b5117c256373f0d9e33720df3731635aebd14d96ddcd29c1d57740e5a`) — **Pending Bitcoin confirmation — submitted 2026-12-27 09:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `siegel_weight_k_2_v2.pdf.ots` certifies `siegel_weight_k_2_v2.pdf` (SHA-256 `13afa6867897a0e63be8613e00c71eb78b818137dd0e731c06403f9031fc2a6a`) — **Pending Bitcoin confirmation — submitted 2026-12-27 09:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25680637
- **GitHub:** https://github.com/david44hello/paper_siegel-weight-k-2/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25680637`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_siegel-weight-k-2/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_siegel-weight-k-2`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_siegel-weight-k-2 (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `siegel_weight_k_2_v2.pdf` and `siegel_weight_k_2_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
