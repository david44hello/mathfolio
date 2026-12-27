# Cryptographic Timestamp Proof — paper_graphical_zonotopes_returns_multipartite (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_graphical_zonotopes_returns_multipartite (v1)`
- **Proof Package Generated:** `2026-12-27 18:25:49 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3a81a3e7b2de07dbc444e7ce20eaaac1560882a4677f8abb5b592eca9ce9a1d3`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 18:25:43 UTC** (signed by DigiCert, serial `0xEDB91A7B4159910C4B6137AE86EC076A`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 18:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `graphical_zonotopes_returns_multipartite_v1.pdf` | 479,455 | `0bbcc07f153d438fda903ce6b0790add267313c9dced43dc4d849ee97f7adc4c` |
| `graphical_zonotopes_returns_multipartite_v1.tex` | 63,373 | `2b91f2730a5c875a2b607127c61f63f5d415426b54ea7ae308395daa43be5907` |
| `graphical_zonotopes_returns_multipartite_v1_source.zip` | 23,856 | `b88322e34adf756e43487b38bc76b584c49feaf53d185d18a1e9a6b67d85f58c` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3a81a3e7b2de07dbc444e7ce20eaaac1560882a4677f8abb5b592eca9ce9a1d3`) at **`2026-12-27 18:25:43 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `graphical_zonotopes_returns_multipartite_v1.pdf.tsr` certifies `graphical_zonotopes_returns_multipartite_v1.pdf` (SHA-256 `0bbcc07f153d438fda903ce6b0790add267313c9dced43dc4d849ee97f7adc4c`) at **`2026-12-27 18:25:43 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3a81a3e7b2de07dbc444e7ce20eaaac1560882a4677f8abb5b592eca9ce9a1d3`) — **Pending Bitcoin confirmation — submitted 2026-12-27 18:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `graphical_zonotopes_returns_multipartite_v1.pdf.ots` certifies `graphical_zonotopes_returns_multipartite_v1.pdf` (SHA-256 `0bbcc07f153d438fda903ce6b0790add267313c9dced43dc4d849ee97f7adc4c`) — **Pending Bitcoin confirmation — submitted 2026-12-27 18:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25694195
- **GitHub:** https://github.com/david44hello/paper_graphical_zonotopes_returns_multipartite/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25694195`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_graphical_zonotopes_returns_multipartite/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_graphical_zonotopes_returns_multipartite`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_graphical_zonotopes_returns_multipartite (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `graphical_zonotopes_returns_multipartite_v1.pdf` and `graphical_zonotopes_returns_multipartite_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
