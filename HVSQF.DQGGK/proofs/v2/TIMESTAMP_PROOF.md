# Cryptographic Timestamp Proof — paper_weighted_extremal_metrics_kahler_classes (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_weighted_extremal_metrics_kahler_classes (v2)`
- **Proof Package Generated:** `2026-12-26 19:00:54 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `08f2d678f1e86627956e864f66a7a7a8823b19d1d8a9233a12968185932b1a34`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 19:00:39 UTC** (signed by DigiCert, serial `0x3D30F0E519A379EBBB45B8E3E07CD03E`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #981722 at 2026-12-26 19:15:05 UTC** (block hash `00000000000000000001f62c515da17c688a2577cf479fa920646629adca7863`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `weighted_extremal_metrics_kahler_classes_v2.pdf` | 571,125 | `d2acb8ce0ec3a41c336c7409417c72ed96b913e09043e9143499c133a00d9001` |
| `weighted_extremal_metrics_kahler_classes_v2.tex` | 126,890 | `4e1efd378318580a5a28c156156b683e292df4ade50184f8d8f0c5c5b9a1734d` |
| `weighted_extremal_metrics_kahler_classes_v2_source.zip` | 44,254 | `ed8b056dccbe940abb20fcb13dc1ce99510e0c6ed71d10aab8c49c6cce70ac7d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `08f2d678f1e86627956e864f66a7a7a8823b19d1d8a9233a12968185932b1a34`) at **`2026-12-26 19:00:39 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `weighted_extremal_metrics_kahler_classes_v2.pdf.tsr` certifies `weighted_extremal_metrics_kahler_classes_v2.pdf` (SHA-256 `d2acb8ce0ec3a41c336c7409417c72ed96b913e09043e9143499c133a00d9001`) at **`2026-12-26 19:00:39 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `08f2d678f1e86627956e864f66a7a7a8823b19d1d8a9233a12968185932b1a34`) — **Confirmed in Bitcoin block #981722 at `2026-12-26 19:15:05 UTC`** (block `00000000000000000001f62c515da17c688a2577cf479fa920646629adca7863`).
- **OpenTimestamps (`.ots`):** `weighted_extremal_metrics_kahler_classes_v2.pdf.ots` certifies `weighted_extremal_metrics_kahler_classes_v2.pdf` (SHA-256 `d2acb8ce0ec3a41c336c7409417c72ed96b913e09043e9143499c133a00d9001`) — **Confirmed in Bitcoin block #981722 at `2026-12-26 19:15:05 UTC`** (block `00000000000000000001f62c515da17c688a2577cf479fa920646629adca7863`).

## Public Links & Third-Party Web Archives
- **GitHub:** https://github.com/david44hello/paper_weighted_extremal_metrics_kahler_classes/releases/tag/v2
- **Wayback Machine** (`https://github.com/david44hello/paper_weighted_extremal_metrics_kahler_classes/releases/tag/v2`): `unavailable` (Best-effort ping did not complete within 6s (URLError: <urlopen error [Errno -3] Temporary failure in name resolution>))
- **Software Heritage** (`https://github.com/david44hello/paper_weighted_extremal_metrics_kahler_classes`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `weighted_extremal_metrics_kahler_classes_v2.pdf` and `weighted_extremal_metrics_kahler_classes_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
