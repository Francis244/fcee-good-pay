import { readFileSync } from "node:fs";
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const must = [
  "Fcee Good Pay", "GoodBuild", "0xa4ec", "42220",
  "0x62B8B11039FcfE5aB0C56E502b1C372A3d2a9c7A", // G$ on Celo
  "0xC361A6E67822a0EDc17D899227dd9FC50BD62F42", // IdentityV4
  "0xa9059cbb", "0x70a08231", "0x313ce567", "0x3af32abf", "0x2d0e9b46",
  "eth_requestAccounts", "wallet_switchEthereumChain", "eth_sendTransaction",
  "eth_getTransactionReceipt", "celoscan.io/tx/", "Copy payment link",
  "Share on WhatsApp", "Demo preview only", "never ask for your seed phrase",
  "not any school",
];
let fail = 0;
for (const s of must) if (!html.includes(s)) { console.error("MISSING:", s); fail++; }
if (/seed phrase.{0,30}(enter|type|paste)/i.test(html)) { console.error("BAD: asks for seed phrase"); fail++; }
if (html.includes("privateKey") || html.includes("mnemonic")) { console.error("BAD: secret handling"); fail++; }
// JS syntax check: extract script and parse it
const js = html.split("<script>")[1].split("</script>")[0];
new Function(js.replace('"use strict";', ""));
console.log(fail ? `FAIL ${fail}` : `PASS ${must.length} checks + JS parses`);
process.exit(fail ? 1 : 0);
