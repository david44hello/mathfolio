# Cryptographic Timestamp Proof — paper_weak-exchange-phase-separation-t-j-model (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_weak-exchange-phase-separation-t-j-model (v3)`
- **Proof Package Generated:** `2026-12-30 12:37:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `1f054349fba522f61bcdb05f801e7a8594c4dee9d676a7a208ab63ea646854a1`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 12:37:06 UTC** (signed by DigiCert, serial `0xCC0DBBF5E91A7D7E4FC129563EF51C85`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 12:37 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `weak_exchange_t_j_model_v3.pdf` | 978,946 | `518a6410620a85267ecdfbcbddb1e7bc0daf277b4c4ce6950ff9a79a1af560eb` |
| `weak_exchange_t_j_model_v3.tex` | 214,239 | `46542a27ac82c63f9a432ad793f6de303197d05afed6e6f65c7c95445a69b2a0` |
| `weak_exchange_t_j_model_v3_source.zip` | 184,339 | `a0294d8811d814fe934e987546d1952cd10f314f2c192d9b47a1e086974f98ac` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `1f054349fba522f61bcdb05f801e7a8594c4dee9d676a7a208ab63ea646854a1`) at **`2026-12-30 12:37:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `weak_exchange_t_j_model_v3.pdf.tsr` certifies `weak_exchange_t_j_model_v3.pdf` (SHA-256 `518a6410620a85267ecdfbcbddb1e7bc0daf277b4c4ce6950ff9a79a1af560eb`) at **`2026-12-30 12:37:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `1f054349fba522f61bcdb05f801e7a8594c4dee9d676a7a208ab63ea646854a1`) — **Pending Bitcoin confirmation — submitted 2026-12-30 12:37 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `weak_exchange_t_j_model_v3.pdf.ots` certifies `weak_exchange_t_j_model_v3.pdf` (SHA-256 `518a6410620a85267ecdfbcbddb1e7bc0daf277b4c4ce6950ff9a79a1af560eb`) — **Pending Bitcoin confirmation — submitted 2026-12-30 12:37 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25790360
- **GitHub:** https://github.com/david44hello/paper_weak-exchange-phase-separation-t-j-model/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25790360`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_weak-exchange-phase-separation-t-j-model/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_weak-exchange-phase-separation-t-j-model`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_weak-exchange-phase-separation-t-j-model (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `weak_exchange_t_j_model_v3.pdf` and `weak_exchange_t_j_model_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
