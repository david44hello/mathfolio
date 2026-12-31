# Cryptographic Timestamp Proof — paper_radiation_reaction_five_laws (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_radiation_reaction_five_laws (v2)`
- **Proof Package Generated:** `2026-12-30 22:55:19 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `95b6991b2036d62a5470af33e2117ef5fa85e2b1f06ed991a63f372ba72d3a63`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 22:55:06 UTC** (signed by DigiCert, serial `0x8A9F5A194E1575C36F232F2A3635E420`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #982373 at 2026-12-30 23:09:42 UTC** (block hash `0000000000000000000049358b9c545d205cab2402355d1e168a3f709e12a475`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `radiation_reaction_five_laws_v2.pdf` | 1,513,610 | `f34870000f4fb0a37e70dd8b82f3008f0d4656218f8abc46c4f0aa4cff8ae651` |
| `radiation_reaction_five_laws_v2.tex` | 200,897 | `a6166a9117b3f3dafa63f7d43ab553ddaae6034091301043654d68b6c0c106e9` |
| `radiation_reaction_five_laws_v2_source.zip` | 4,143,017 | `809206d17f238ee4e72368e5a4d619fbf52b3ecf841a7001644d20e1bf822aa7` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `95b6991b2036d62a5470af33e2117ef5fa85e2b1f06ed991a63f372ba72d3a63`) at **`2026-12-30 22:55:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `radiation_reaction_five_laws_v2.pdf.tsr` certifies `radiation_reaction_five_laws_v2.pdf` (SHA-256 `f34870000f4fb0a37e70dd8b82f3008f0d4656218f8abc46c4f0aa4cff8ae651`) at **`2026-12-30 22:55:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `95b6991b2036d62a5470af33e2117ef5fa85e2b1f06ed991a63f372ba72d3a63`) — **Confirmed in Bitcoin block #982373 at `2026-12-30 23:09:42 UTC`** (block `0000000000000000000049358b9c545d205cab2402355d1e168a3f709e12a475`).
- **OpenTimestamps (`.ots`):** `radiation_reaction_five_laws_v2.pdf.ots` certifies `radiation_reaction_five_laws_v2.pdf` (SHA-256 `f34870000f4fb0a37e70dd8b82f3008f0d4656218f8abc46c4f0aa4cff8ae651`) — **Confirmed in Bitcoin block #982373 at `2026-12-30 23:09:42 UTC`** (block `0000000000000000000049358b9c545d205cab2402355d1e168a3f709e12a475`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25811871
- **GitHub:** https://github.com/david44hello/paper_radiation_reaction_five_laws/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25811871`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_radiation_reaction_five_laws/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_radiation_reaction_five_laws`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `radiation_reaction_five_laws_v2.pdf` and `radiation_reaction_five_laws_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
