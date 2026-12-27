# Cryptographic Timestamp Proof — paper_yang_inequalities_uniform (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_yang_inequalities_uniform (v1)`
- **Proof Package Generated:** `2026-12-27 13:25:52 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `246547ea47498219403908099c20ed72c2b5ce37718b5180dadc4697fd9f24cc`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 13:25:46 UTC** (signed by DigiCert, serial `0x77D9F89C36ECD0F65BADE869046657AC`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 13:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `yang_inequalities_uniform_v1.pdf` | 409,080 | `0b34bb91402c98f999e1d4d78286d4f3565fc44f2266dc2409ed8633fd8ac3b7` |
| `yang_inequalities_uniform_v1.tex` | 36,319 | `311bf017789ff22b056c34440d07f7a5fe3997d07293ee7d650a31409b5534f8` |
| `yang_inequalities_uniform_v1_source.zip` | 13,937 | `a9415abff5f3de9083321e3feb24189d4a8d27a991621b7b2b5c88a1570ed75d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `246547ea47498219403908099c20ed72c2b5ce37718b5180dadc4697fd9f24cc`) at **`2026-12-27 13:25:46 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `yang_inequalities_uniform_v1.pdf.tsr` certifies `yang_inequalities_uniform_v1.pdf` (SHA-256 `0b34bb91402c98f999e1d4d78286d4f3565fc44f2266dc2409ed8633fd8ac3b7`) at **`2026-12-27 13:25:46 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `246547ea47498219403908099c20ed72c2b5ce37718b5180dadc4697fd9f24cc`) — **Pending Bitcoin confirmation — submitted 2026-12-27 13:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `yang_inequalities_uniform_v1.pdf.ots` certifies `yang_inequalities_uniform_v1.pdf` (SHA-256 `0b34bb91402c98f999e1d4d78286d4f3565fc44f2266dc2409ed8633fd8ac3b7`) — **Pending Bitcoin confirmation — submitted 2026-12-27 13:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25687398
- **GitHub:** https://github.com/david44hello/paper_yang_inequalities_uniform/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25687398`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_yang_inequalities_uniform/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_yang_inequalities_uniform`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_yang_inequalities_uniform (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `yang_inequalities_uniform_v1.pdf` and `yang_inequalities_uniform_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
