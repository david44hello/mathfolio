# Cryptographic Timestamp Proof — paper_carlsson_rank_alternating_contractions_long_odd_products (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_carlsson_rank_alternating_contractions_long_odd_products (v1)`
- **Proof Package Generated:** `2027-01-02 00:26:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a8b444a4b256d4fded109ab63a7f8e5841f10f0ec50c8ce90e1d6ee98e8ee032`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 00:26:06 UTC** (signed by DigiCert, serial `0x6D325A05C6BA631565FDCD8586A84CC7`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 00:26 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `carlsson_rank_alternating_contractions_long_odd_products_v1.pdf` | 1,144,164 | `8b887ef2866f77f46d93d63f6e53e786ed165f81969a679db5efe483e20aa9b0` |
| `carlsson_rank_alternating_contractions_long_odd_products_v1.tex` | 417,658 | `39baef86adda83445969a416efafc3ef5c483e33b8535ccd221b81a7fbc44246` |
| `carlsson_rank_alternating_contractions_long_odd_products_v1_source.zip` | 137,531 | `3b47fe213fbbbe0bb1be08d335a6564e5e32f79e64e220acbdc461256ea8061a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a8b444a4b256d4fded109ab63a7f8e5841f10f0ec50c8ce90e1d6ee98e8ee032`) at **`2027-01-02 00:26:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `carlsson_rank_alternating_contractions_long_odd_products_v1.pdf.tsr` certifies `carlsson_rank_alternating_contractions_long_odd_products_v1.pdf` (SHA-256 `8b887ef2866f77f46d93d63f6e53e786ed165f81969a679db5efe483e20aa9b0`) at **`2027-01-02 00:26:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a8b444a4b256d4fded109ab63a7f8e5841f10f0ec50c8ce90e1d6ee98e8ee032`) — **Pending Bitcoin confirmation — submitted 2027-01-02 00:26 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `carlsson_rank_alternating_contractions_long_odd_products_v1.pdf.ots` certifies `carlsson_rank_alternating_contractions_long_odd_products_v1.pdf` (SHA-256 `8b887ef2866f77f46d93d63f6e53e786ed165f81969a679db5efe483e20aa9b0`) — **Pending Bitcoin confirmation — submitted 2027-01-02 00:26 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25885003
- **GitHub:** https://github.com/david44hello/paper_carlsson_rank_alternating_contractions_long_odd_products/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25885003`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_carlsson_rank_alternating_contractions_long_odd_products/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_carlsson_rank_alternating_contractions_long_odd_products`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_carlsson_rank_alternating_contractions_long_odd_products (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `carlsson_rank_alternating_contractions_long_odd_products_v1.pdf` and `carlsson_rank_alternating_contractions_long_odd_products_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
