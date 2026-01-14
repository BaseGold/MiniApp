# BaseGold Mini App

A portfolio tracker and rewards dashboard for $BGOLD holders on Base.

## Features

- **Portfolio Dashboard** - View your $BGOLD balance and holder status
- **VNXAU Reflections** - Track and claim gold-backed token rewards
- **GoldXBT Predictions** - AI-powered gold price predictions (coming soon)
- **Light/Dark Mode** - Toggle between themes

## Tech Stack

- Next.js 15
- wagmi + viem (wallet connections)
- OnchainKit (Coinbase smart wallet)
- TailwindCSS

## Getting Started

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

```
NEXT_PUBLIC_CDP_PROJECT_ID=your_coinbase_project_id
```

## Build

```bash
npm run build
```

## Links

- Website: [goldonbase.xyz](https://goldonbase.xyz)
- Twitter: [@GoldOnBase](https://x.com/GoldOnBase)

## License

Proprietary - All Rights Reserved. See [LICENSE](LICENSE) for details.
