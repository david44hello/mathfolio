# Cryptographic Timestamp Proof — paper_list_edge_colouring_forbidden_colours (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_list_edge_colouring_forbidden_colours (v1)`
- **Proof Package Generated:** `2027-01-02 00:43:15 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6b96faa606525dcd8c906befb954b4db53338ea79d446a295d521fe7cb6ed6aa`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 00:43:07 UTC** (signed by DigiCert, serial `0x694BDB8A562D4D7AA8071BC3114253F8`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 00:43 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `list_edge_colouring_forbidden_colours_v1.pdf` | 1,029,140 | `89b1c2cc1d4b6776d06f30e0479559ac7f2caad44824e8403c9f3d14f5e70bcd` |
| `list_edge_colouring_forbidden_colours_v1.tex` | 474,829 | `f7a9a5fb8d92fe36d6966905d8678d873f7ae5fce780728f3e19eb4e47f5944a` |
| `list_edge_colouring_forbidden_colours_v1_source.zip` | 151,028 | `5b35296e7128e2dddd160ee42725c9831bb267224d753630a6874ce31a9c8da5` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6b96faa606525dcd8c906befb954b4db53338ea79d446a295d521fe7cb6ed6aa`) at **`2027-01-02 00:43:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `list_edge_colouring_forbidden_colours_v1.pdf.tsr` certifies `list_edge_colouring_forbidden_colours_v1.pdf` (SHA-256 `89b1c2cc1d4b6776d06f30e0479559ac7f2caad44824e8403c9f3d14f5e70bcd`) at **`2027-01-02 00:43:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6b96faa606525dcd8c906befb954b4db53338ea79d446a295d521fe7cb6ed6aa`) — **Pending Bitcoin confirmation — submitted 2027-01-02 00:43 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `list_edge_colouring_forbidden_colours_v1.pdf.ots` certifies `list_edge_colouring_forbidden_colours_v1.pdf` (SHA-256 `89b1c2cc1d4b6776d06f30e0479559ac7f2caad44824e8403c9f3d14f5e70bcd`) — **Pending Bitcoin confirmation — submitted 2027-01-02 00:43 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25884442
- **GitHub:** https://github.com/david44hello/paper_list_edge_colouring_forbidden_colours/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25884442`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_list_edge_colouring_forbidden_colours/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_list_edge_colouring_forbidden_colours`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_list_edge_colouring_forbidden_colours (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `list_edge_colouring_forbidden_colours_v1.pdf` and `list_edge_colouring_forbidden_colours_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
