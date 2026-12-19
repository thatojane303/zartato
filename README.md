# Zartato

ZarTATO uses ZRT, a fixed-supply ERC-20 utility token for the ZarTATO
community-action ecosystem in South Africa.

ZRT is not an investment, security, or speculative asset. It has no mint
function, burn function, administrator role, or upgrade mechanism.

## Token assumptions

- The fixed supply is 1,000,000,000 ZRT.
- The full supply is assigned to the deployer in the constructor.
- No later address can mint additional ZRT.
- `FIXED_SUPPLY` is set in token units of 18 decimals.

## Development

```sh
npm install
npm run build
npm test
```

## Base Sepolia deployment

Copy `.env.example` to `.env`, set a funded Base Sepolia deployer key, and use:

```sh
npm run deploy:base-sepolia
npm run verify:base-sepolia -- <DEPLOYED_ZRT_ADDRESS>
```

Base Sepolia:

- Chain ID: `84532`
- RPC: `https://sepolia.base.org` (or `BASE_SEPOLIA_RPC_URL`)
- Explorer: `https://sepolia.basescan.org`
