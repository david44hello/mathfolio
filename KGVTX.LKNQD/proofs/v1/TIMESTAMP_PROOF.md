# Cryptographic Timestamp Proof — paper_common_exceptional_set_subsequential_limits (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_common_exceptional_set_subsequential_limits (v1)`
- **Proof Package Generated:** `2027-01-02 00:47:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `fb4fdccd6a466a0753ce5a2adde4c934dac67d8e40f52520a8439e2c02261484`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 00:47:06 UTC** (signed by DigiCert, serial `0x7CA9F1DD75E242D2B740FF18406382DF`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 00:47 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `common_exceptional_set_subsequential_limits_v1.pdf` | 448,921 | `22eb6b7b5e42c059831011413b62410a68d607bf8c5d00ccd20cfc46e9bec4e6` |
| `common_exceptional_set_subsequential_limits_v1.tex` | 62,074 | `eaa5fffb57b5931f73512c1ce151eace7c915583f1dfb3b5debba124d66fb196` |
| `common_exceptional_set_subsequential_limits_v1_source.zip` | 21,370 | `0dde3a43ea5f7f4181773231eb6d87138b50af451dea42070341058be0e93f4f` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `fb4fdccd6a466a0753ce5a2adde4c934dac67d8e40f52520a8439e2c02261484`) at **`2027-01-02 00:47:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `common_exceptional_set_subsequential_limits_v1.pdf.tsr` certifies `common_exceptional_set_subsequential_limits_v1.pdf` (SHA-256 `22eb6b7b5e42c059831011413b62410a68d607bf8c5d00ccd20cfc46e9bec4e6`) at **`2027-01-02 00:47:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `fb4fdccd6a466a0753ce5a2adde4c934dac67d8e40f52520a8439e2c02261484`) — **Pending Bitcoin confirmation — submitted 2027-01-02 00:47 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `common_exceptional_set_subsequential_limits_v1.pdf.ots` certifies `common_exceptional_set_subsequential_limits_v1.pdf` (SHA-256 `22eb6b7b5e42c059831011413b62410a68d607bf8c5d00ccd20cfc46e9bec4e6`) — **Pending Bitcoin confirmation — submitted 2027-01-02 00:47 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25885248
- **GitHub:** https://github.com/david44hello/paper_common_exceptional_set_subsequential_limits/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25885248`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_common_exceptional_set_subsequential_limits/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_common_exceptional_set_subsequential_limits`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_common_exceptional_set_subsequential_limits (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `common_exceptional_set_subsequential_limits_v1.pdf` and `common_exceptional_set_subsequential_limits_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
