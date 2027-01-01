# Cryptographic Timestamp Proof — paper_convex_fronts_hyperbolic_space (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_convex_fronts_hyperbolic_space (v2)`
- **Proof Package Generated:** `2027-01-01 03:50:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `817591afd653ab6da162160ff123acfe06b1aae88a6ca334917e80b7c02cd6ad`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 03:50:07 UTC** (signed by DigiCert, serial `0xE4D5CCC20AC1E72CD66A29B2DE084D0E`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 03:50 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `convex_fronts_hyperbolic_space_v2.pdf` | 535,911 | `5ea0d6360fe08b3f7305868e737c7cb74addd121a3a195f4abc1811ed1d0caf0` |
| `convex_fronts_hyperbolic_space_v2.tex` | 93,034 | `bf97e38611b72d8b173b5899196a4500f4e67a550915aeb268551cdef02a73fa` |
| `convex_fronts_hyperbolic_space_v2_source.zip` | 31,052 | `41d86742cc38984686558534daba77733d56077833358c270a61251a81017b99` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `817591afd653ab6da162160ff123acfe06b1aae88a6ca334917e80b7c02cd6ad`) at **`2027-01-01 03:50:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `convex_fronts_hyperbolic_space_v2.pdf.tsr` certifies `convex_fronts_hyperbolic_space_v2.pdf` (SHA-256 `5ea0d6360fe08b3f7305868e737c7cb74addd121a3a195f4abc1811ed1d0caf0`) at **`2027-01-01 03:50:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `817591afd653ab6da162160ff123acfe06b1aae88a6ca334917e80b7c02cd6ad`) — **Pending Bitcoin confirmation — submitted 2027-01-01 03:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `convex_fronts_hyperbolic_space_v2.pdf.ots` certifies `convex_fronts_hyperbolic_space_v2.pdf` (SHA-256 `5ea0d6360fe08b3f7305868e737c7cb74addd121a3a195f4abc1811ed1d0caf0`) — **Pending Bitcoin confirmation — submitted 2027-01-01 03:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25857464
- **GitHub:** https://github.com/david44hello/paper_convex_fronts_hyperbolic_space/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25857464`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_convex_fronts_hyperbolic_space/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_convex_fronts_hyperbolic_space`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_convex_fronts_hyperbolic_space (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `convex_fronts_hyperbolic_space_v2.pdf` and `convex_fronts_hyperbolic_space_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
