# Cryptographic Timestamp Proof — paper_billiard_edge_visits (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_billiard_edge_visits (v1)`
- **Proof Package Generated:** `2027-01-01 12:10:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `557f5e4fc85cd388f58f5ec71c16639493dbaa7d04f853f0f333e12c5adee4dd`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 12:10:06 UTC** (signed by DigiCert, serial `0x13774DD8669871FCFE47B59376CE0BAB`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 12:10 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `billiard_edge_visits_v1.pdf` | 681,546 | `66c59399b952a72b75bdb42cc0537f9a54876bee8862a32e74fa8127e6396659` |
| `billiard_edge_visits_v1.tex` | 156,488 | `7291da415c9be3052a403666f6debb5d244a468d5ea4b1d5386c85172273c655` |
| `billiard_edge_visits_v1_source.zip` | 52,980 | `9a6c97a512a9dfe605b4830053084383abffa6de0c86aa0fda6e389a38ad57fd` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `557f5e4fc85cd388f58f5ec71c16639493dbaa7d04f853f0f333e12c5adee4dd`) at **`2027-01-01 12:10:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `billiard_edge_visits_v1.pdf.tsr` certifies `billiard_edge_visits_v1.pdf` (SHA-256 `66c59399b952a72b75bdb42cc0537f9a54876bee8862a32e74fa8127e6396659`) at **`2027-01-01 12:10:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `557f5e4fc85cd388f58f5ec71c16639493dbaa7d04f853f0f333e12c5adee4dd`) — **Pending Bitcoin confirmation — submitted 2027-01-01 12:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `billiard_edge_visits_v1.pdf.ots` certifies `billiard_edge_visits_v1.pdf` (SHA-256 `66c59399b952a72b75bdb42cc0537f9a54876bee8862a32e74fa8127e6396659`) — **Pending Bitcoin confirmation — submitted 2027-01-01 12:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25865334
- **GitHub:** https://github.com/david44hello/paper_billiard_edge_visits/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25865334`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_billiard_edge_visits/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_billiard_edge_visits`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_billiard_edge_visits (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `billiard_edge_visits_v1.pdf` and `billiard_edge_visits_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
