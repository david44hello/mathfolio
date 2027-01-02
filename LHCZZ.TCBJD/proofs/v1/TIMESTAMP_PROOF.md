# Cryptographic Timestamp Proof — paper_carlsson_toral_rank_nilpotent_metabelian (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_carlsson_toral_rank_nilpotent_metabelian (v1)`
- **Proof Package Generated:** `2027-01-02 00:51:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `864e0ecf5dbae8cbfe4b273fb2ae86f9518a491cda82f281160a7e33886a8e6c`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 00:51:06 UTC** (signed by DigiCert, serial `0x9CDDF27D343748DE6B049EFD3F6AB096`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 00:51 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `carlsson_toral_rank_nilpotent_metabelian_v1.pdf` | 1,232,169 | `9cda8c97faba5a75d8b6c2f413f48f603438965641c3f55a62755a4bb756127a` |
| `carlsson_toral_rank_nilpotent_metabelian_v1.tex` | 455,752 | `872f771ede148551866ed16b67efa65aeba07a2ca09c2240ad20d50298af76a1` |
| `carlsson_toral_rank_nilpotent_metabelian_v1_source.zip` | 153,553 | `e443ab50262618db7c9b21d667b2e68a086a4211f4e8b3f93d7c25947382a8d4` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `864e0ecf5dbae8cbfe4b273fb2ae86f9518a491cda82f281160a7e33886a8e6c`) at **`2027-01-02 00:51:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `carlsson_toral_rank_nilpotent_metabelian_v1.pdf.tsr` certifies `carlsson_toral_rank_nilpotent_metabelian_v1.pdf` (SHA-256 `9cda8c97faba5a75d8b6c2f413f48f603438965641c3f55a62755a4bb756127a`) at **`2027-01-02 00:51:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `864e0ecf5dbae8cbfe4b273fb2ae86f9518a491cda82f281160a7e33886a8e6c`) — **Pending Bitcoin confirmation — submitted 2027-01-02 00:51 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `carlsson_toral_rank_nilpotent_metabelian_v1.pdf.ots` certifies `carlsson_toral_rank_nilpotent_metabelian_v1.pdf` (SHA-256 `9cda8c97faba5a75d8b6c2f413f48f603438965641c3f55a62755a4bb756127a`) — **Pending Bitcoin confirmation — submitted 2027-01-02 00:51 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25884610
- **GitHub:** https://github.com/david44hello/paper_carlsson_toral_rank_nilpotent_metabelian/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25884610`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_carlsson_toral_rank_nilpotent_metabelian/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_carlsson_toral_rank_nilpotent_metabelian`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_carlsson_toral_rank_nilpotent_metabelian (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `carlsson_toral_rank_nilpotent_metabelian_v1.pdf` and `carlsson_toral_rank_nilpotent_metabelian_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
