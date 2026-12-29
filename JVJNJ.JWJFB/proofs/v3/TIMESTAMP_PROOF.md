# Cryptographic Timestamp Proof — paper_weak-exchange-phase-separation-t-j-model-square-lattice (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_weak-exchange-phase-separation-t-j-model-square-lattice (v3)`
- **Proof Package Generated:** `2026-12-29 09:25:38 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `7fcbec00edffd7c638b24852f9e4a662e824d6b370e58cf93d6d1941ed00fcbb`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 09:25:32 UTC** (signed by DigiCert, serial `0x2FA71C07F26D24E87CB0E9E98EA80A1E`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 09:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `weak_exchange_t_j_model_square_lattice_v3.pdf` | 800,213 | `4138fddd6679e8c28b6a4d811e5abade31cacff22e84cd04bf93c698e3855ec5` |
| `weak_exchange_t_j_model_square_lattice_v3.tex` | 148,071 | `372ed95cec1d0ff166e18e99e4ad3516bc083a34886825f56777e13b4cc7ddea` |
| `weak_exchange_t_j_model_square_lattice_v3_source.zip` | 174,545 | `b16e2f8bda68db1e14b0276f044eb888d4f0cc9445e9e9439223c926c524fd3d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `7fcbec00edffd7c638b24852f9e4a662e824d6b370e58cf93d6d1941ed00fcbb`) at **`2026-12-29 09:25:32 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `weak_exchange_t_j_model_square_lattice_v3.pdf.tsr` certifies `weak_exchange_t_j_model_square_lattice_v3.pdf` (SHA-256 `4138fddd6679e8c28b6a4d811e5abade31cacff22e84cd04bf93c698e3855ec5`) at **`2026-12-29 09:25:32 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `7fcbec00edffd7c638b24852f9e4a662e824d6b370e58cf93d6d1941ed00fcbb`) — **Pending Bitcoin confirmation — submitted 2026-12-29 09:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `weak_exchange_t_j_model_square_lattice_v3.pdf.ots` certifies `weak_exchange_t_j_model_square_lattice_v3.pdf` (SHA-256 `4138fddd6679e8c28b6a4d811e5abade31cacff22e84cd04bf93c698e3855ec5`) — **Pending Bitcoin confirmation — submitted 2026-12-29 09:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25747102
- **GitHub:** https://github.com/david44hello/paper_weak-exchange-phase-separation-t-j-model-square-lattice/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25747102`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_weak-exchange-phase-separation-t-j-model-square-lattice/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_weak-exchange-phase-separation-t-j-model-square-lattice`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `weak_exchange_t_j_model_square_lattice_v3.pdf` and `weak_exchange_t_j_model_square_lattice_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
