# Cryptographic Timestamp Proof — paper_common_exceptional_set_subsequential_limits (v4)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_common_exceptional_set_subsequential_limits (v4)`
- **Proof Package Generated:** `2027-01-02 11:58:42 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `247a53c2bf2234abfbfc57c66554c266a72ea110a2050e8ea94122dc674db447`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 11:58:35 UTC** (signed by DigiCert, serial `0x53651EDB920D09FDFA667AE486FE69AC`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 11:58 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `common_exceptional_set_subsequential_limits_v4.pdf` | 998,935 | `a1210f03f679a382e9502aefd1eee2451cfb2e21f00c30a992783e6a41ddb7ba` |
| `common_exceptional_set_subsequential_limits_v4.tex` | 325,419 | `af675af398e0baa0f0a3bf6e8d763d8d2560c90bc3a8a34dd1c4f2717399541d` |
| `common_exceptional_set_subsequential_limits_v4_source.zip` | 98,198 | `4b39317991c509433e725d207753cdba1075c40c5e030e58cd10735fd253dda7` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `247a53c2bf2234abfbfc57c66554c266a72ea110a2050e8ea94122dc674db447`) at **`2027-01-02 11:58:35 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `common_exceptional_set_subsequential_limits_v4.pdf.tsr` certifies `common_exceptional_set_subsequential_limits_v4.pdf` (SHA-256 `a1210f03f679a382e9502aefd1eee2451cfb2e21f00c30a992783e6a41ddb7ba`) at **`2027-01-02 11:58:35 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `247a53c2bf2234abfbfc57c66554c266a72ea110a2050e8ea94122dc674db447`) — **Pending Bitcoin confirmation — submitted 2027-01-02 11:58 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `common_exceptional_set_subsequential_limits_v4.pdf.ots` certifies `common_exceptional_set_subsequential_limits_v4.pdf` (SHA-256 `a1210f03f679a382e9502aefd1eee2451cfb2e21f00c30a992783e6a41ddb7ba`) — **Pending Bitcoin confirmation — submitted 2027-01-02 11:58 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25895731
- **GitHub:** https://github.com/david44hello/paper_common_exceptional_set_subsequential_limits/tree/v4
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25895731`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_common_exceptional_set_subsequential_limits/tree/v4`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_common_exceptional_set_subsequential_limits`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_common_exceptional_set_subsequential_limits (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `common_exceptional_set_subsequential_limits_v4.pdf` and `common_exceptional_set_subsequential_limits_v4.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
