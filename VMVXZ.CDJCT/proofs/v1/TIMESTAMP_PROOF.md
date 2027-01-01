# Cryptographic Timestamp Proof — paper_michel_boundary_rigidity_generic (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_michel_boundary_rigidity_generic (v1)`
- **Proof Package Generated:** `2027-01-01 13:15:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `e7a243a7772e568348fcb4fa291ba92f00dbbf525691c59cf400f64eb6a9d31a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 13:15:07 UTC** (signed by DigiCert, serial `0xE8E85670A47AEF7E287C222BC490E8A2`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 13:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `michel_boundary_rigidity_generic_v1.pdf` | 787,645 | `244a2e6add5a916d1244ac270fb74b09993edcb18c2774181da885f1ef8d881f` |
| `michel_boundary_rigidity_generic_v1.tex` | 222,195 | `bf6b7b028e8427fff76b97162407807a957c40f93c422d57bd6d5b7aa183586a` |
| `michel_boundary_rigidity_generic_v1_source.zip` | 68,693 | `a3499d01d36ce8a74fc72fb416ac28bcf3a37b54f6776d967d8f73d58ff9211f` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `e7a243a7772e568348fcb4fa291ba92f00dbbf525691c59cf400f64eb6a9d31a`) at **`2027-01-01 13:15:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `michel_boundary_rigidity_generic_v1.pdf.tsr` certifies `michel_boundary_rigidity_generic_v1.pdf` (SHA-256 `244a2e6add5a916d1244ac270fb74b09993edcb18c2774181da885f1ef8d881f`) at **`2027-01-01 13:15:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `e7a243a7772e568348fcb4fa291ba92f00dbbf525691c59cf400f64eb6a9d31a`) — **Pending Bitcoin confirmation — submitted 2027-01-01 13:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `michel_boundary_rigidity_generic_v1.pdf.ots` certifies `michel_boundary_rigidity_generic_v1.pdf` (SHA-256 `244a2e6add5a916d1244ac270fb74b09993edcb18c2774181da885f1ef8d881f`) — **Pending Bitcoin confirmation — submitted 2027-01-01 13:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25866903
- **GitHub:** https://github.com/david44hello/paper_michel_boundary_rigidity_generic/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25866903`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_michel_boundary_rigidity_generic/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_michel_boundary_rigidity_generic`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_michel_boundary_rigidity_generic (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `michel_boundary_rigidity_generic_v1.pdf` and `michel_boundary_rigidity_generic_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
