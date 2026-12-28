# Cryptographic Timestamp Proof — paper_viterbo_inequality_parallelotopes (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_viterbo_inequality_parallelotopes (v2)`
- **Proof Package Generated:** `2026-12-28 02:45:29 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6a87a9a57b09bf71a8f96e7ec57cf865ae1420f67b75b1ecbbea2b05c70bf35d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 02:45:23 UTC** (signed by DigiCert, serial `0x65EF3FF589DC01396EE6F834EF4CBCA2`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 02:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `viterbo_parallelotopes_v2.pdf` | 359,094 | `95a565cb70d99fdf20882c0c17c86c4f8a91c207e05fca25cf1504e82dece0b2` |
| `viterbo_parallelotopes_v2.tex` | 23,021 | `c3651b137af7c291df239553b06be35978dbdce101c0cdb0b9a64cc63e79cd5c` |
| `viterbo_parallelotopes_v2_source.zip` | 9,090 | `4f5a27343db86080810aa30659d3d6ddda2dad4a864849c4a3658340d42e48cd` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6a87a9a57b09bf71a8f96e7ec57cf865ae1420f67b75b1ecbbea2b05c70bf35d`) at **`2026-12-28 02:45:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `viterbo_parallelotopes_v2.pdf.tsr` certifies `viterbo_parallelotopes_v2.pdf` (SHA-256 `95a565cb70d99fdf20882c0c17c86c4f8a91c207e05fca25cf1504e82dece0b2`) at **`2026-12-28 02:45:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6a87a9a57b09bf71a8f96e7ec57cf865ae1420f67b75b1ecbbea2b05c70bf35d`) — **Pending Bitcoin confirmation — submitted 2026-12-28 02:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `viterbo_parallelotopes_v2.pdf.ots` certifies `viterbo_parallelotopes_v2.pdf` (SHA-256 `95a565cb70d99fdf20882c0c17c86c4f8a91c207e05fca25cf1504e82dece0b2`) — **Pending Bitcoin confirmation — submitted 2026-12-28 02:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25703079
- **GitHub:** https://github.com/david44hello/paper_viterbo_inequality_parallelotopes/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25703079`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_viterbo_inequality_parallelotopes/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_viterbo_inequality_parallelotopes`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_viterbo_inequality_parallelotopes (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `viterbo_parallelotopes_v2.pdf` and `viterbo_parallelotopes_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
