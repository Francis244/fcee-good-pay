# Fcee Good Pay

**Pay school fees with G$ on Celo — simple, low-cost payments for students and families.**

Built for the **GoodBuild** hackathon (Celo / GoodDollar) by Eze Francis Chika.
GoodBuild project: https://goodbuildit.xyz/hackathon/projects?vote=f99b8447-0bc5-45fa-95f0-e2d0792bb51d

## What it does

1. A school creates a fee invoice: student, class, term, amount in G$, and the
   school's Celo wallet address.
2. The invoice is shared as one link (copy link or WhatsApp). The invoice
   details travel in the link hash — no server, no account, no custody.
3. A parent/student opens the link, connects a wallet (MetaMask, MiniPay or
   another Celo wallet), sees their live G$ balance and GoodDollar
   verified-human status, reviews the exact recipient and amount, and pays.
4. Payment is a direct ERC-20 `transfer` of G$ on Celo mainnet from payer to
   school. The app waits for the on-chain receipt, then saves a receipt on the
   device with the CeloScan transaction link and a downloadable receipt file.

## GoodDollar / Celo integration

- Network: Celo mainnet (chain ID 42220), RPC `https://forno.celo.org`
- G$ token: `0x62B8B11039FcfE5aB0C56E502b1C372A3d2a9c7A`
  (`balanceOf`, `decimals`, `transfer`)
- GoodDollar IdentityV4: `0xC361A6E67822a0EDc17D899227dd9FC50BD62F42`
  (`getWhitelistedRoot`, `isWhitelisted`) — shown as the payer's
  verified-human status.

No backend, no API keys, no seed phrase or private key is ever requested.
Example preset amounts in the UI are examples only, not any school's fees.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Wallet features need a browser wallet on Celo mainnet. Without a wallet you
can still create/share invoices and preview a demo receipt (clearly labelled
demo — no payment is made).

## Test

```bash
node tests/smoke.mjs
```

Checks the page wires the correct Celo chain, G$ token, IdentityV4 contract,
function selectors, payment confirmation, share link and receipt flow, and
that it never asks for a seed phrase.

## Deploy (GitHub Pages)

Push this folder as a public repo, then enable Pages from the `main` branch
root. The app is a single static `index.html`, so Pages serves it as-is.

## Safety

- Always confirm the school wallet address with the school before paying.
- The wallet approval screen is the final check: amount + recipient.
- Confirmed blockchain payments cannot be reversed by this app.
