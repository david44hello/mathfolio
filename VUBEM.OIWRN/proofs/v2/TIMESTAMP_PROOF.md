# Cryptographic Timestamp Proof — paper_five-spherical-zones (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_five-spherical-zones (v2)`
- **Proof Package Generated:** `2026-12-24 12:42:27 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `f740e1190b784f438cb158484ddf6cf8e58b74f3d13c3b3e17d91429e5b54f6d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 12:42:20 UTC** (signed by DigiCert, serial `0x53FDEF4A37C4F0272CCCE3111DBF1720`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 12:42 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `Goel_Five_Spherical_Zones_v2.pdf` | 593,276 | `ad9f8dd6bb78bcecf13e05befe13783d32e6f1e7331f98fdd4ceda4d11197684` |
| `Goel_Five_Spherical_Zones_v2.tex` | 97,010 | `a3f4a1dc265c678ab7d1e84186e6f71b3173eefb352402c3245dbcf074d15520` |
| `Goel_Five_Spherical_Zones_v2_source.zip` | 35,763 | `09839182f31b80ce80b46fd1cfd05b69a764bf7db49b7dab304ceffdc484ebbe` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `f740e1190b784f438cb158484ddf6cf8e58b74f3d13c3b3e17d91429e5b54f6d`) at **`2026-12-24 12:42:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `Goel_Five_Spherical_Zones_v2.pdf.tsr` certifies `Goel_Five_Spherical_Zones_v2.pdf` (SHA-256 `ad9f8dd6bb78bcecf13e05befe13783d32e6f1e7331f98fdd4ceda4d11197684`) at **`2026-12-24 12:42:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `f740e1190b784f438cb158484ddf6cf8e58b74f3d13c3b3e17d91429e5b54f6d`) — **Pending Bitcoin confirmation — submitted 2026-12-24 12:42 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `Goel_Five_Spherical_Zones_v2.pdf.ots` certifies `Goel_Five_Spherical_Zones_v2.pdf` (SHA-256 `ad9f8dd6bb78bcecf13e05befe13783d32e6f1e7331f98fdd4ceda4d11197684`) — **Pending Bitcoin confirmation — submitted 2026-12-24 12:42 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25600949
- **GitHub:** https://github.com/david44hello/paper_five-spherical-zones/tree/v2
- **Wayback Machine** (`https://zenodo.org/records/25600949`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_five-spherical-zones/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_five-spherical-zones`): `unavailable` (Best-effort ping did not complete within 6s (URLError: <urlopen error _ssl.c:984: The handshake operation timed out>))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `Goel_Five_Spherical_Zones_v2.pdf` and `Goel_Five_Spherical_Zones_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
