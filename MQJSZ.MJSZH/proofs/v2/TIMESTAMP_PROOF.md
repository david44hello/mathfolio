# Cryptographic Timestamp Proof — paper_packing_bounds_dirichlet_overlap (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_packing_bounds_dirichlet_overlap (v2)`
- **Proof Package Generated:** `2026-12-28 09:26:35 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `76ecc6570709edc0e5d21554e04d760c58d2af69a8875202d30913507678cced`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 09:26:29 UTC** (signed by DigiCert, serial `0x81741B6EA338BB0D26A2681C26753943`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #981984 at 2026-12-28 09:34:15 UTC** (block hash `000000000000000000022771eff5052f744dc6b43caeefd9f6516d4710b9e9bb`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `packing_bounds_overlap_v2.pdf` | 508,629 | `776a1a70a84bd7eb058065a47ac1c5b69b159d549374305d292271203fd56064` |
| `packing_bounds_overlap_v2.tex` | 94,075 | `5b3d9e77d40d6ea6b944aa19fe557b7e6815d76ae7af7ff1900f087b75f98dc6` |
| `packing_bounds_overlap_v2_source.zip` | 33,928 | `205c789168834ce8210c494faf3b5a5ed916ae3981e151496d5b0b970924d69f` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `76ecc6570709edc0e5d21554e04d760c58d2af69a8875202d30913507678cced`) at **`2026-12-28 09:26:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `packing_bounds_overlap_v2.pdf.tsr` certifies `packing_bounds_overlap_v2.pdf` (SHA-256 `776a1a70a84bd7eb058065a47ac1c5b69b159d549374305d292271203fd56064`) at **`2026-12-28 09:26:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `76ecc6570709edc0e5d21554e04d760c58d2af69a8875202d30913507678cced`) — **Confirmed in Bitcoin block #981984 at `2026-12-28 09:34:15 UTC`** (block `000000000000000000022771eff5052f744dc6b43caeefd9f6516d4710b9e9bb`).
- **OpenTimestamps (`.ots`):** `packing_bounds_overlap_v2.pdf.ots` certifies `packing_bounds_overlap_v2.pdf` (SHA-256 `776a1a70a84bd7eb058065a47ac1c5b69b159d549374305d292271203fd56064`) — **Confirmed in Bitcoin block #981984 at `2026-12-28 09:34:15 UTC`** (block `000000000000000000022771eff5052f744dc6b43caeefd9f6516d4710b9e9bb`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25711503
- **GitHub:** https://github.com/david44hello/paper_packing_bounds_dirichlet_overlap/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25711503`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_packing_bounds_dirichlet_overlap/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_packing_bounds_dirichlet_overlap`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `packing_bounds_overlap_v2.pdf` and `packing_bounds_overlap_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
