# Cryptographic Timestamp Proof — paper_common_exceptional_set_subsequential_limits (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_common_exceptional_set_subsequential_limits (v2)`
- **Proof Package Generated:** `2027-01-02 02:04:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `7aa8fa9dd9a7dddc845ef290ed2c976518e6dec4469b2acab165dcea8908d5a8`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 02:04:06 UTC** (signed by DigiCert, serial `0xFFB7980B3C1F2B01E320C448BA5B563B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 02:04 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `common_exceptional_set_subsequential_limits_v2.pdf` | 553,469 | `82a15c3fb37c720017ec79d40ce51ad73f6e3e3381522dcafaf25a68ef95f680` |
| `common_exceptional_set_subsequential_limits_v2.tex` | 110,538 | `f3dc55e0fa4a23ade0d0c0b7e9193791c1559b0d08b98d7aad707aa0f4794d9c` |
| `common_exceptional_set_subsequential_limits_v2_source.zip` | 36,972 | `36f6859158c997d512f09e224cb465ab4e41166105865f872a693aa864f75a5e` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `7aa8fa9dd9a7dddc845ef290ed2c976518e6dec4469b2acab165dcea8908d5a8`) at **`2027-01-02 02:04:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `common_exceptional_set_subsequential_limits_v2.pdf.tsr` certifies `common_exceptional_set_subsequential_limits_v2.pdf` (SHA-256 `82a15c3fb37c720017ec79d40ce51ad73f6e3e3381522dcafaf25a68ef95f680`) at **`2027-01-02 02:04:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `7aa8fa9dd9a7dddc845ef290ed2c976518e6dec4469b2acab165dcea8908d5a8`) — **Pending Bitcoin confirmation — submitted 2027-01-02 02:04 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `common_exceptional_set_subsequential_limits_v2.pdf.ots` certifies `common_exceptional_set_subsequential_limits_v2.pdf` (SHA-256 `82a15c3fb37c720017ec79d40ce51ad73f6e3e3381522dcafaf25a68ef95f680`) — **Pending Bitcoin confirmation — submitted 2027-01-02 02:04 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25886801
- **GitHub:** https://github.com/david44hello/paper_common_exceptional_set_subsequential_limits/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25886801`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_common_exceptional_set_subsequential_limits/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_common_exceptional_set_subsequential_limits`): `unavailable` (Best-effort ping did not complete within 6s (URLError: <urlopen error _ssl.c:984: The handshake operation timed out>))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `common_exceptional_set_subsequential_limits_v2.pdf` and `common_exceptional_set_subsequential_limits_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
