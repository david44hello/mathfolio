# Cryptographic Timestamp Proof — paper_hubbard-model-one-nearly-round-drop (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hubbard-model-one-nearly-round-drop (v2)`
- **Proof Package Generated:** `2026-12-29 13:27:46 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `e3201cee53ce454f411dcbf2189c5d2d8d8ac1f9d24589cff012fab7d2233507`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 13:27:39 UTC** (signed by DigiCert, serial `0x8EA995C57B8B2F4F21BBBD12996B80B1`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 13:27 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hubbard_model_one_nearly_round_drop_v2.pdf` | 648,380 | `0c2dcde3edf625273bc2ef533062060d1c0c18aa3b865ea08c39a0facf778fe7` |
| `hubbard_model_one_nearly_round_drop_v2.tex` | 145,301 | `b000baeedbbdec7cd6709c231e40ccf7cfdbb9b75ffbdbff4cdebc29c2059b58` |
| `hubbard_model_one_nearly_round_drop_v2_source.zip` | 44,772 | `2e4d9ae3532911ae77c183f9e6e65fad8dca0c8ad667a8711e65942fac42a6b5` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `e3201cee53ce454f411dcbf2189c5d2d8d8ac1f9d24589cff012fab7d2233507`) at **`2026-12-29 13:27:39 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hubbard_model_one_nearly_round_drop_v2.pdf.tsr` certifies `hubbard_model_one_nearly_round_drop_v2.pdf` (SHA-256 `0c2dcde3edf625273bc2ef533062060d1c0c18aa3b865ea08c39a0facf778fe7`) at **`2026-12-29 13:27:39 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `e3201cee53ce454f411dcbf2189c5d2d8d8ac1f9d24589cff012fab7d2233507`) — **Pending Bitcoin confirmation — submitted 2026-12-29 13:27 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hubbard_model_one_nearly_round_drop_v2.pdf.ots` certifies `hubbard_model_one_nearly_round_drop_v2.pdf` (SHA-256 `0c2dcde3edf625273bc2ef533062060d1c0c18aa3b865ea08c39a0facf778fe7`) — **Pending Bitcoin confirmation — submitted 2026-12-29 13:27 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25755064
- **GitHub:** https://github.com/david44hello/paper_hubbard-model-one-nearly-round-drop/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25755064`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hubbard-model-one-nearly-round-drop/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hubbard-model-one-nearly-round-drop`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hubbard-model-one-nearly-round-drop (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hubbard_model_one_nearly_round_drop_v2.pdf` and `hubbard_model_one_nearly_round_drop_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
