# Cryptographic Timestamp Proof — paper_lyapunov_ball_volumes (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_lyapunov_ball_volumes (v1)`
- **Proof Package Generated:** `2027-01-02 02:28:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `788d054d7ec800f6d8ac1992f401b975795e087a5d9a7e5d81bca61e5ac10b5a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 02:28:06 UTC** (signed by DigiCert, serial `0xEC92366A298A7CAEED9B88A24D9F5012`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 02:28 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `lyapunov_ball_volumes_v1.pdf` | 554,089 | `7a5332735e9d911da0be4cd0e05117d22814452dfc995c1d7cb7025d3fa9cff3` |
| `lyapunov_ball_volumes_v1.tex` | 99,640 | `d9b78f342ab7f1a261a021bacd6c48f7096b719ec24908efb008c41063b8d067` |
| `lyapunov_ball_volumes_v1_source.zip` | 31,703 | `274e6b3dfdbe08dc886472b13724460a1d75538d78e13e3a2d88ba240bb628d1` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `788d054d7ec800f6d8ac1992f401b975795e087a5d9a7e5d81bca61e5ac10b5a`) at **`2027-01-02 02:28:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `lyapunov_ball_volumes_v1.pdf.tsr` certifies `lyapunov_ball_volumes_v1.pdf` (SHA-256 `7a5332735e9d911da0be4cd0e05117d22814452dfc995c1d7cb7025d3fa9cff3`) at **`2027-01-02 02:28:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `788d054d7ec800f6d8ac1992f401b975795e087a5d9a7e5d81bca61e5ac10b5a`) — **Pending Bitcoin confirmation — submitted 2027-01-02 02:28 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `lyapunov_ball_volumes_v1.pdf.ots` certifies `lyapunov_ball_volumes_v1.pdf` (SHA-256 `7a5332735e9d911da0be4cd0e05117d22814452dfc995c1d7cb7025d3fa9cff3`) — **Pending Bitcoin confirmation — submitted 2027-01-02 02:28 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25886587
- **GitHub:** https://github.com/david44hello/paper_lyapunov_ball_volumes/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25886587`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_lyapunov_ball_volumes/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_lyapunov_ball_volumes`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_lyapunov_ball_volumes (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `lyapunov_ball_volumes_v1.pdf` and `lyapunov_ball_volumes_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
