# Cryptographic Timestamp Proof — paper_riesz_means_below_order_one (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_riesz_means_below_order_one (v1)`
- **Proof Package Generated:** `2026-12-26 16:10:28 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `db8e286b35260c7e8310a1d92ebb208ce426ad805cd16962a05ef86d92a5e8c5`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 16:10:22 UTC** (signed by DigiCert, serial `0x8585C0374A6A8A114A00F452233D10EF`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 16:10 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `riesz_means_below_order_one_v1.pdf` | 470,579 | `3a971037ce987cf1cbbac096a90e3eb789bf6430ba8321b71be0ce1cf4462a38` |
| `riesz_means_below_order_one_v1.tex` | 69,989 | `423eb1eaca0a2de60426381853604ae927b039e51af7fca95a43ecaf95a5cd3a` |
| `riesz_means_below_order_one_v1_source.zip` | 25,843 | `cd14471f9b458c6d761e7b5d99ecfa437525f0dcc2e381d1e1b78959120b3ca7` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `db8e286b35260c7e8310a1d92ebb208ce426ad805cd16962a05ef86d92a5e8c5`) at **`2026-12-26 16:10:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `riesz_means_below_order_one_v1.pdf.tsr` certifies `riesz_means_below_order_one_v1.pdf` (SHA-256 `3a971037ce987cf1cbbac096a90e3eb789bf6430ba8321b71be0ce1cf4462a38`) at **`2026-12-26 16:10:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `db8e286b35260c7e8310a1d92ebb208ce426ad805cd16962a05ef86d92a5e8c5`) — **Pending Bitcoin confirmation — submitted 2026-12-26 16:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `riesz_means_below_order_one_v1.pdf.ots` certifies `riesz_means_below_order_one_v1.pdf` (SHA-256 `3a971037ce987cf1cbbac096a90e3eb789bf6430ba8321b71be0ce1cf4462a38`) — **Pending Bitcoin confirmation — submitted 2026-12-26 16:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25660978
- **GitHub:** https://github.com/david44hello/paper_riesz_means_below_order_one/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25660978`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_riesz_means_below_order_one/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_riesz_means_below_order_one`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_riesz_means_below_order_one (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `riesz_means_below_order_one_v1.pdf` and `riesz_means_below_order_one_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
