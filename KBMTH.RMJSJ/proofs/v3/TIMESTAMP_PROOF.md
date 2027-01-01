# Cryptographic Timestamp Proof — paper_kac_exponential_relaxation_without_chaos (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_kac_exponential_relaxation_without_chaos (v3)`
- **Proof Package Generated:** `2027-01-01 20:15:51 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `bbdb74e73364a4e3719e8d013b7e4e833a0e759e991ad4477dc373a0b7f44ed9`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 20:15:45 UTC** (signed by DigiCert, serial `0x48F4A262AD45D1FD35BB252306DF5E1E`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 20:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `kac_exponential_relaxation_without_chaos_v3.pdf` | 2,091,786 | `3725b06976896bf9c2cb0c8ccaacf21b36d7aeadf7c88f37447e795283be320d` |
| `kac_exponential_relaxation_without_chaos_v3.tex` | 321,489 | `450f7fba210d4f79756abe063ff7c9d338b29db4ee959de696d9ef40c3f252f3` |
| `kac_exponential_relaxation_without_chaos_v3_source.zip` | 3,292,454 | `2f7930ba97430a6f8e4957d31e67daa307ddc62ac6c143db94aaec08877dc51c` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `bbdb74e73364a4e3719e8d013b7e4e833a0e759e991ad4477dc373a0b7f44ed9`) at **`2027-01-01 20:15:45 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `kac_exponential_relaxation_without_chaos_v3.pdf.tsr` certifies `kac_exponential_relaxation_without_chaos_v3.pdf` (SHA-256 `3725b06976896bf9c2cb0c8ccaacf21b36d7aeadf7c88f37447e795283be320d`) at **`2027-01-01 20:15:45 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `bbdb74e73364a4e3719e8d013b7e4e833a0e759e991ad4477dc373a0b7f44ed9`) — **Pending Bitcoin confirmation — submitted 2027-01-01 20:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `kac_exponential_relaxation_without_chaos_v3.pdf.ots` certifies `kac_exponential_relaxation_without_chaos_v3.pdf` (SHA-256 `3725b06976896bf9c2cb0c8ccaacf21b36d7aeadf7c88f37447e795283be320d`) — **Pending Bitcoin confirmation — submitted 2027-01-01 20:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **GitHub:** https://github.com/david44hello/paper_kac_exponential_relaxation_without_chaos/tree/v3
- **Wayback Machine** (`https://github.com/david44hello/paper_kac_exponential_relaxation_without_chaos/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_kac_exponential_relaxation_without_chaos`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_kac_exponential_relaxation_without_chaos (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `kac_exponential_relaxation_without_chaos_v3.pdf` and `kac_exponential_relaxation_without_chaos_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
