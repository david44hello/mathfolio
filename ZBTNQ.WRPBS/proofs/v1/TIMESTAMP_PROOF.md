# Cryptographic Timestamp Proof — paper_list_edge_colouring_repeated_triples (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_list_edge_colouring_repeated_triples (v1)`
- **Proof Package Generated:** `2027-01-01 09:35:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `bef88fd9ecb044f9a1a1cf043f6110271d1cbe5bfd22f14ce0dac0c060c46667`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 09:35:06 UTC** (signed by DigiCert, serial `0x579CD05A39BFBFA39525CEC77F099167`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 09:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `list_edge_colouring_repeated_triples_v1.pdf` | 930,596 | `e45472a9b4ede8af8fee59b23ff715e9706b7b5a2ace0da431a27caffaac2037` |
| `list_edge_colouring_repeated_triples_v1.tex` | 402,559 | `5a34525c215bce250af9e97d9b9f900f0419f145a66beacb16d1f7c36d850856` |
| `list_edge_colouring_repeated_triples_v1_source.zip` | 128,975 | `f21a16ae1d746f8a67b7e93eb2ea33d8586ca8c4fbcf32cba89393678b58c087` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `bef88fd9ecb044f9a1a1cf043f6110271d1cbe5bfd22f14ce0dac0c060c46667`) at **`2027-01-01 09:35:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `list_edge_colouring_repeated_triples_v1.pdf.tsr` certifies `list_edge_colouring_repeated_triples_v1.pdf` (SHA-256 `e45472a9b4ede8af8fee59b23ff715e9706b7b5a2ace0da431a27caffaac2037`) at **`2027-01-01 09:35:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `bef88fd9ecb044f9a1a1cf043f6110271d1cbe5bfd22f14ce0dac0c060c46667`) — **Pending Bitcoin confirmation — submitted 2027-01-01 09:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `list_edge_colouring_repeated_triples_v1.pdf.ots` certifies `list_edge_colouring_repeated_triples_v1.pdf` (SHA-256 `e45472a9b4ede8af8fee59b23ff715e9706b7b5a2ace0da431a27caffaac2037`) — **Pending Bitcoin confirmation — submitted 2027-01-01 09:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25862477
- **GitHub:** https://github.com/david44hello/paper_list_edge_colouring_repeated_triples/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25862477`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_list_edge_colouring_repeated_triples/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_list_edge_colouring_repeated_triples`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_list_edge_colouring_repeated_triples (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `list_edge_colouring_repeated_triples_v1.pdf` and `list_edge_colouring_repeated_triples_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
