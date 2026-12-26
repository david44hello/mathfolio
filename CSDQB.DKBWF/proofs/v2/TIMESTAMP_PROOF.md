# Cryptographic Timestamp Proof — paper_polya_ball_sections (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_polya_ball_sections (v2)`
- **Proof Package Generated:** `2026-12-26 21:08:37 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `57fece431f6204de2d9420ad982b8fbfc2b3401b18534f74dd1ef5b03c27a6ec`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 21:08:36 UTC** (signed by DigiCert, serial `0xB4DAA3E304FB37B6B1F0D173D08F6BCC`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 21:08 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `polya_ball_sections_v2.pdf` | 527,515 | `9e71368ffddeccd6c764001182155af7d9e8cf103f65c9f78385c6159e529e60` |
| `polya_ball_sections_v2.tex` | 104,638 | `c917e48d5c10c7bdd4cd632d46e4bfd5d107a50069d22d071b6913cd7781f625` |
| `polya_ball_sections_v2_source.zip` | 37,093 | `efef78eb240ea662b41207d87fc42113bfdd21291895f66307b006bbc74baffd` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `57fece431f6204de2d9420ad982b8fbfc2b3401b18534f74dd1ef5b03c27a6ec`) at **`2026-12-26 21:08:36 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `polya_ball_sections_v2.pdf.tsr` certifies `polya_ball_sections_v2.pdf` (SHA-256 `9e71368ffddeccd6c764001182155af7d9e8cf103f65c9f78385c6159e529e60`) at **`2026-12-26 21:08:36 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `57fece431f6204de2d9420ad982b8fbfc2b3401b18534f74dd1ef5b03c27a6ec`) — **Pending Bitcoin confirmation — submitted 2026-12-26 21:08 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `polya_ball_sections_v2.pdf.ots` certifies `polya_ball_sections_v2.pdf` (SHA-256 `9e71368ffddeccd6c764001182155af7d9e8cf103f65c9f78385c6159e529e60`) — **Pending Bitcoin confirmation — submitted 2026-12-26 21:08 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25667559
- **GitHub:** https://github.com/david44hello/paper_polya_ball_sections/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25667559`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_polya_ball_sections/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_polya_ball_sections`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_polya_ball_sections (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `polya_ball_sections_v2.pdf` and `polya_ball_sections_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
