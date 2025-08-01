# Privacy DCA Bot

A privacy-preserving DCA (Dollar Cost Averaging) bot with batch processing and FHE encryption. This project is part of the ZAMA Bounty Program.

## Features
- **FHE Encryption**: Secure order parameters (amount, frequency) using Fully Homomorphic Encryption.
- **Batch Processing**: Aggregate orders for gas efficiency.
- **Uniswap Integration**: Swap tokens via Uniswap.

## Tech Stack
- **Backend**: Solidity (Hardhat), FHEVM
- **Frontend**: React, ethers.js, fhevm-js

## Setup
1. Install dependencies:
```bash
npm install
cd frontend && npm install
```
2. Deploy contracts:
```bash
npx hardhat run scripts/deploy.ts --network sepolia
```
3. Start frontend:
```bash
cd frontend && npm start
```

## Usage
1. Connect MetaMask to Sepolia.
2. Submit encrypted orders via the frontend.
3. Orders are executed in batches.

## ZAMA Bounty Program
This project is developed for the ZAMA Bounty Program, focusing on privacy-preserving blockchain applications using FHE.

## License
MIT