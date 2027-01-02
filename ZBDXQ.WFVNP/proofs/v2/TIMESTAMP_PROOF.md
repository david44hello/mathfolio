# Cryptographic Timestamp Proof — paper_carlsson_const_deg_large_p (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_carlsson_const_deg_large_p (v2)`
- **Proof Package Generated:** `2027-01-02 04:34:15 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `32053bb26d9af35b4912d2e5b3f2a22925790a666a41e5ce73646a0dd420a49f`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 04:34:09 UTC** (signed by DigiCert, serial `0x85F92665BF4675F32BB35A44BEF8227A`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 04:34 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `carlsson_const_deg_large_p_v2.pdf` | 944,634 | `032b6f7e2b944d4960918c5a0a3cd61d62f966b6567d8930513d42a149537c2d` |
| `carlsson_const_deg_large_p_v2.tex` | 232,980 | `0fb414c03353d857cad1b03f1522730e07077d74648906bd5826a22612e38cb8` |
| `carlsson_const_deg_large_p_v2_source.zip` | 63,901 | `5028fd7bff347607473ecad8c6073b97a5337b3250d3636c7688c08f71414f67` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `32053bb26d9af35b4912d2e5b3f2a22925790a666a41e5ce73646a0dd420a49f`) at **`2027-01-02 04:34:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `carlsson_const_deg_large_p_v2.pdf.tsr` certifies `carlsson_const_deg_large_p_v2.pdf` (SHA-256 `032b6f7e2b944d4960918c5a0a3cd61d62f966b6567d8930513d42a149537c2d`) at **`2027-01-02 04:34:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `32053bb26d9af35b4912d2e5b3f2a22925790a666a41e5ce73646a0dd420a49f`) — **Pending Bitcoin confirmation — submitted 2027-01-02 04:34 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `carlsson_const_deg_large_p_v2.pdf.ots` certifies `carlsson_const_deg_large_p_v2.pdf` (SHA-256 `032b6f7e2b944d4960918c5a0a3cd61d62f966b6567d8930513d42a149537c2d`) — **Pending Bitcoin confirmation — submitted 2027-01-02 04:34 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25888808
- **GitHub:** https://github.com/david44hello/paper_carlsson_const_deg_large_p/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25888808`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_carlsson_const_deg_large_p/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_carlsson_const_deg_large_p`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_carlsson_const_deg_large_p (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `carlsson_const_deg_large_p_v2.pdf` and `carlsson_const_deg_large_p_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
