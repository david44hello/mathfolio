# Cryptographic Timestamp Proof — paper_weak-exchange-phase-separation-t-j-model (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_weak-exchange-phase-separation-t-j-model (v2)`
- **Proof Package Generated:** `2026-12-28 06:24:11 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `738549c5ef0c72349e6b88fb05167fca9d60f6851b60b0b527601cfebdea3bfe`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 06:24:05 UTC** (signed by DigiCert, serial `0x24D7ACAA7D9CD1A95284B45E421B0E00`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #981956 at 2026-12-28 06:27:04 UTC** (block hash `00000000000000000000b9a78222be99990561cd7f983cb27e361c863bc42fb8`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `weak_exchange_t_j_model_v2.pdf` | 759,155 | `65f0e9b25ac48e914f033c5fe46a8c166da04b8727efee20e5803bbc36f0d71c` |
| `weak_exchange_t_j_model_v2.tex` | 179,486 | `e89f89e4513a766c0ee7927444bddc416173be6a85bbbf04a34906979b399975` |
| `weak_exchange_t_j_model_v2_source.zip` | 55,486 | `acbfd68922ac9cdca35a1e90f1bd8998276edb1240a3b33bd4dfb5dd8e7ddac1` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `738549c5ef0c72349e6b88fb05167fca9d60f6851b60b0b527601cfebdea3bfe`) at **`2026-12-28 06:24:05 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `weak_exchange_t_j_model_v2.pdf.tsr` certifies `weak_exchange_t_j_model_v2.pdf` (SHA-256 `65f0e9b25ac48e914f033c5fe46a8c166da04b8727efee20e5803bbc36f0d71c`) at **`2026-12-28 06:24:05 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `738549c5ef0c72349e6b88fb05167fca9d60f6851b60b0b527601cfebdea3bfe`) — **Confirmed in Bitcoin block #981956 at `2026-12-28 06:27:04 UTC`** (block `00000000000000000000b9a78222be99990561cd7f983cb27e361c863bc42fb8`).
- **OpenTimestamps (`.ots`):** `weak_exchange_t_j_model_v2.pdf.ots` certifies `weak_exchange_t_j_model_v2.pdf` (SHA-256 `65f0e9b25ac48e914f033c5fe46a8c166da04b8727efee20e5803bbc36f0d71c`) — **Confirmed in Bitcoin block #981956 at `2026-12-28 06:27:04 UTC`** (block `00000000000000000000b9a78222be99990561cd7f983cb27e361c863bc42fb8`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25705469
- **GitHub:** https://github.com/david44hello/paper_weak-exchange-phase-separation-t-j-model/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25705469`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_weak-exchange-phase-separation-t-j-model/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_weak-exchange-phase-separation-t-j-model`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_weak-exchange-phase-separation-t-j-model (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `weak_exchange_t_j_model_v2.pdf` and `weak_exchange_t_j_model_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
