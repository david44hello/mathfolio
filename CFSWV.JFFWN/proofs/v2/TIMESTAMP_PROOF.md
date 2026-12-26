# Cryptographic Timestamp Proof — paper_polya_lipschitz_high_frequency (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_polya_lipschitz_high_frequency (v2)`
- **Proof Package Generated:** `2026-12-26 21:30:27 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `fb7517076e2921294bfb88a8fd415b5dffe731b30dd893e50a49b4d3f89b1858`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 21:30:25 UTC** (signed by DigiCert, serial `0x99C1FD6D4F54AC27895AC686A46A62F4`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 21:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `polya_lipschitz_high_frequency_v2.pdf` | 972,108 | `7fadb752b490e0e871097df24359c1c24d7a959cdd2d3c22f4db27e03f9866db` |
| `polya_lipschitz_high_frequency_v2.tex` | 353,496 | `f875f11b7c9abbf0237dc91fa2ffbfd5465bcfd629466e6b8495b2de8c639ab8` |
| `polya_lipschitz_high_frequency_v2_source.zip` | 119,491 | `0789d882fc9604b04f488b72339f6b72a99a67d4676ade8da3213b10f9b7ae37` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `fb7517076e2921294bfb88a8fd415b5dffe731b30dd893e50a49b4d3f89b1858`) at **`2026-12-26 21:30:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `polya_lipschitz_high_frequency_v2.pdf.tsr` certifies `polya_lipschitz_high_frequency_v2.pdf` (SHA-256 `7fadb752b490e0e871097df24359c1c24d7a959cdd2d3c22f4db27e03f9866db`) at **`2026-12-26 21:30:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `fb7517076e2921294bfb88a8fd415b5dffe731b30dd893e50a49b4d3f89b1858`) — **Pending Bitcoin confirmation — submitted 2026-12-26 21:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `polya_lipschitz_high_frequency_v2.pdf.ots` certifies `polya_lipschitz_high_frequency_v2.pdf` (SHA-256 `7fadb752b490e0e871097df24359c1c24d7a959cdd2d3c22f4db27e03f9866db`) — **Pending Bitcoin confirmation — submitted 2026-12-26 21:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25668187
- **GitHub:** https://github.com/david44hello/paper_polya_lipschitz_high_frequency/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25668187`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_polya_lipschitz_high_frequency/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_polya_lipschitz_high_frequency`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_polya_lipschitz_high_frequency (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `polya_lipschitz_high_frequency_v2.pdf` and `polya_lipschitz_high_frequency_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
