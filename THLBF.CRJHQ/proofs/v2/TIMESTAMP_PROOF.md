# Cryptographic Timestamp Proof — paper_common_palettes_multi_hub_list_edge_colouring (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_common_palettes_multi_hub_list_edge_colouring (v2)`
- **Proof Package Generated:** `2027-01-02 08:40:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `bb34788eead4bddb6160e81ceaca4e38df37705b14528f992017499788d5a162`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 08:40:06 UTC** (signed by DigiCert, serial `0xC24F237F089E8F5B6B0B74EA5E0FC5C3`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 08:40 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `common_palettes_multi_hub_list_edge_colouring_v2.pdf` | 1,330,372 | `9d524d0b47dd6a34f21ae8878a8f75a6dd5b4e9da47fbdcc2a2e4d7054216e96` |
| `common_palettes_multi_hub_list_edge_colouring_v2.tex` | 610,147 | `399085a598271379b884ee2a7728a41a300d67a0c045edb707fc0e56ebc2495c` |
| `common_palettes_multi_hub_list_edge_colouring_v2_source.zip` | 189,079 | `bdd51a9558ace4713595f5eea6fb846945b1d331c99213522731ef10d99752b4` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `bb34788eead4bddb6160e81ceaca4e38df37705b14528f992017499788d5a162`) at **`2027-01-02 08:40:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `common_palettes_multi_hub_list_edge_colouring_v2.pdf.tsr` certifies `common_palettes_multi_hub_list_edge_colouring_v2.pdf` (SHA-256 `9d524d0b47dd6a34f21ae8878a8f75a6dd5b4e9da47fbdcc2a2e4d7054216e96`) at **`2027-01-02 08:40:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `bb34788eead4bddb6160e81ceaca4e38df37705b14528f992017499788d5a162`) — **Pending Bitcoin confirmation — submitted 2027-01-02 08:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `common_palettes_multi_hub_list_edge_colouring_v2.pdf.ots` certifies `common_palettes_multi_hub_list_edge_colouring_v2.pdf` (SHA-256 `9d524d0b47dd6a34f21ae8878a8f75a6dd5b4e9da47fbdcc2a2e4d7054216e96`) — **Pending Bitcoin confirmation — submitted 2027-01-02 08:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25892441
- **GitHub:** https://github.com/david44hello/paper_common_palettes_multi_hub_list_edge_colouring/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25892441`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_common_palettes_multi_hub_list_edge_colouring/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_common_palettes_multi_hub_list_edge_colouring`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_common_palettes_multi_hub_list_edge_colouring (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `common_palettes_multi_hub_list_edge_colouring_v2.pdf` and `common_palettes_multi_hub_list_edge_colouring_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
