# Cryptographic Timestamp Proof — paper_weak-exchange-phase-separation-t-j-model-square-lattice (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_weak-exchange-phase-separation-t-j-model-square-lattice (v2)`
- **Proof Package Generated:** `2026-12-28 03:35:31 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `4ea4f801c50db4dc78bd6ce52819be94f087564860fc2073ba1e1ca24ccacb98`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 03:35:25 UTC** (signed by DigiCert, serial `0x5F5451555CD7D7FE31AEE775E1592B11`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 03:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `weak_exchange_t_j_model_square_lattice_v2.pdf` | 634,048 | `6bbe8f713ce3070d160651fb81402d30365e27d8f826bf56e34d5db144e61a24` |
| `weak_exchange_t_j_model_square_lattice_v2.tex` | 129,183 | `bbba49723914aaa8cd2c35e21b95a987d9a911c3ed19cdc7cbae442ea2eda94d` |
| `weak_exchange_t_j_model_square_lattice_v2_source.zip` | 40,464 | `5ec5620d4a0c00378ef66e7a2a8253fceb339c51e562ad4ca98f7a6a613981e9` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `4ea4f801c50db4dc78bd6ce52819be94f087564860fc2073ba1e1ca24ccacb98`) at **`2026-12-28 03:35:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `weak_exchange_t_j_model_square_lattice_v2.pdf.tsr` certifies `weak_exchange_t_j_model_square_lattice_v2.pdf` (SHA-256 `6bbe8f713ce3070d160651fb81402d30365e27d8f826bf56e34d5db144e61a24`) at **`2026-12-28 03:35:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `4ea4f801c50db4dc78bd6ce52819be94f087564860fc2073ba1e1ca24ccacb98`) — **Pending Bitcoin confirmation — submitted 2026-12-28 03:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `weak_exchange_t_j_model_square_lattice_v2.pdf.ots` certifies `weak_exchange_t_j_model_square_lattice_v2.pdf` (SHA-256 `6bbe8f713ce3070d160651fb81402d30365e27d8f826bf56e34d5db144e61a24`) — **Pending Bitcoin confirmation — submitted 2026-12-28 03:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25703934
- **GitHub:** https://github.com/david44hello/paper_weak-exchange-phase-separation-t-j-model-square-lattice/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25703934`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_weak-exchange-phase-separation-t-j-model-square-lattice/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_weak-exchange-phase-separation-t-j-model-square-lattice`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_weak-exchange-phase-separation-t-j-model-square-lattice (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `weak_exchange_t_j_model_square_lattice_v2.pdf` and `weak_exchange_t_j_model_square_lattice_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
