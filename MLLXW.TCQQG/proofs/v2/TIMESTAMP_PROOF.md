# Cryptographic Timestamp Proof — paper_carlsson_rank_three_universal_covers (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_carlsson_rank_three_universal_covers (v2)`
- **Proof Package Generated:** `2027-01-02 10:35:35 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `12397c73e51b76d0cb6ea24d22bcf42d187822f67579b6f8b9cdfea4dc3cc8d5`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 10:35:32 UTC** (signed by DigiCert, serial `0xBC80FECEB91A188CF7BEB4098E3C2AA4`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 10:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `carlsson_universal_cover_v2.pdf` | 1,176,201 | `a05e664a8ba6020e8cb83a007a10d90975bc7675df8243ef2bb20cebfb891969` |
| `carlsson_universal_cover_v2.tex` | 350,994 | `4960e2da0841ff2a524f91cb32a9ec28ee7e8d2198ebfb5c2ea7eac68f51a6c2` |
| `carlsson_universal_cover_v2_source.zip` | 106,909 | `458461c7076f8534452609431838184546b4890ba78b7144128436f6633604f1` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `12397c73e51b76d0cb6ea24d22bcf42d187822f67579b6f8b9cdfea4dc3cc8d5`) at **`2027-01-02 10:35:32 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `carlsson_universal_cover_v2.pdf.tsr` certifies `carlsson_universal_cover_v2.pdf` (SHA-256 `a05e664a8ba6020e8cb83a007a10d90975bc7675df8243ef2bb20cebfb891969`) at **`2027-01-02 10:35:32 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `12397c73e51b76d0cb6ea24d22bcf42d187822f67579b6f8b9cdfea4dc3cc8d5`) — **Pending Bitcoin confirmation — submitted 2027-01-02 10:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `carlsson_universal_cover_v2.pdf.ots` certifies `carlsson_universal_cover_v2.pdf` (SHA-256 `a05e664a8ba6020e8cb83a007a10d90975bc7675df8243ef2bb20cebfb891969`) — **Pending Bitcoin confirmation — submitted 2027-01-02 10:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25895029
- **GitHub:** https://github.com/david44hello/paper_carlsson_rank_three_universal_covers/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25895029`): `http_404` (Best-effort ping returned HTTP 404 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_carlsson_rank_three_universal_covers/tree/v2`): `http_404` (Best-effort ping returned HTTP 404 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_carlsson_rank_three_universal_covers`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_carlsson_rank_three_universal_covers (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `carlsson_universal_cover_v2.pdf` and `carlsson_universal_cover_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
