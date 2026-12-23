# Cryptographic Timestamp Proof — paper_noncomputable-parallel-repetition-exponent (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_noncomputable-parallel-repetition-exponent (v2)`
- **Proof Package Generated:** `2026-12-23 11:50:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `b4cde92a3281153f08f2b784625916c1b318c77f2b23ca32a4c84601a9a7178c`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 11:50:11 UTC** (signed by DigiCert, serial `0x68367BF6DEFE738A57220DC2DB1CAC4D`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 11:50 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `noncomputable_parallel_repetition_exponent_v2_frozen.pdf` | 568,785 | `b434efebba12d0067a308dd0bbf15cd77d81e457f6213477b304cf20d07b671a` |
| `noncomputable_parallel_repetition_exponent_v2.tex` | 93,381 | `c16434653b8d651b36984021fa83bcf5ca12a20d54337b08ba40eeea82290928` |
| `noncomputable_parallel_repetition_exponent_v2_source.zip` | 33,241 | `f37bb5ae55db4ac17e6d53e416d173c8afd25ceb50b3fb4176e4fbf723d14f5d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `b4cde92a3281153f08f2b784625916c1b318c77f2b23ca32a4c84601a9a7178c`) at **`2026-12-23 11:50:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `noncomputable_parallel_repetition_exponent_v2_frozen.pdf.tsr` certifies `noncomputable_parallel_repetition_exponent_v2_frozen.pdf` (SHA-256 `b434efebba12d0067a308dd0bbf15cd77d81e457f6213477b304cf20d07b671a`) at **`2026-12-23 11:50:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `b4cde92a3281153f08f2b784625916c1b318c77f2b23ca32a4c84601a9a7178c`) — **Pending Bitcoin confirmation — submitted 2026-12-23 11:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `noncomputable_parallel_repetition_exponent_v2_frozen.pdf.ots` certifies `noncomputable_parallel_repetition_exponent_v2_frozen.pdf` (SHA-256 `b434efebba12d0067a308dd0bbf15cd77d81e457f6213477b304cf20d07b671a`) — **Pending Bitcoin confirmation — submitted 2026-12-23 11:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25564317
- **GitHub:** https://github.com/david44hello/paper_noncomputable-parallel-repetition-exponent/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25564317`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_noncomputable-parallel-repetition-exponent/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_noncomputable-parallel-repetition-exponent`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `noncomputable_parallel_repetition_exponent_v2_frozen.pdf` and `noncomputable_parallel_repetition_exponent_v2_frozen.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
