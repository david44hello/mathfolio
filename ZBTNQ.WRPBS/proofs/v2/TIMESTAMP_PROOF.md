# Cryptographic Timestamp Proof — paper_list_edge_colouring_repeated_triples (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_list_edge_colouring_repeated_triples (v2)`
- **Proof Package Generated:** `2027-01-02 00:35:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `d1d48a31381b467f8b7415900ac3a7c495bacb72be1150ed478bbc0cd9127600`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 00:35:07 UTC** (signed by DigiCert, serial `0x543F58CD2281E3DE8E30067424FF4EBF`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 00:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `list_edge_colouring_repeated_triples_v2.pdf` | 1,597,819 | `4163bf96ddd379bf6dee27a3bd6610bfdfb1a11a7d991c4c3a285231158ff1cb` |
| `list_edge_colouring_repeated_triples_v2.tex` | 891,675 | `0cea344194a094376eb26113441a6f9d0e74aa7757faeb36d6303481c11bdabe` |
| `list_edge_colouring_repeated_triples_v2_source.zip` | 279,583 | `ef6e68edb722d5ff5bd2ff18f0189686bb767cb99417d1f93cbccec86fe56cf1` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `d1d48a31381b467f8b7415900ac3a7c495bacb72be1150ed478bbc0cd9127600`) at **`2027-01-02 00:35:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `list_edge_colouring_repeated_triples_v2.pdf.tsr` certifies `list_edge_colouring_repeated_triples_v2.pdf` (SHA-256 `4163bf96ddd379bf6dee27a3bd6610bfdfb1a11a7d991c4c3a285231158ff1cb`) at **`2027-01-02 00:35:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `d1d48a31381b467f8b7415900ac3a7c495bacb72be1150ed478bbc0cd9127600`) — **Pending Bitcoin confirmation — submitted 2027-01-02 00:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `list_edge_colouring_repeated_triples_v2.pdf.ots` certifies `list_edge_colouring_repeated_triples_v2.pdf` (SHA-256 `4163bf96ddd379bf6dee27a3bd6610bfdfb1a11a7d991c4c3a285231158ff1cb`) — **Pending Bitcoin confirmation — submitted 2027-01-02 00:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25884635
- **GitHub:** https://github.com/david44hello/paper_list_edge_colouring_repeated_triples/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25884635`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_list_edge_colouring_repeated_triples/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_list_edge_colouring_repeated_triples`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_list_edge_colouring_repeated_triples (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `list_edge_colouring_repeated_triples_v2.pdf` and `list_edge_colouring_repeated_triples_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
