# Street NFTs, moved from Ethereum to Polygon

Five pictures of rainy streets around the world, minted on an Ethereum test network and sent across the bridge to Polygon.

The contract mints a whole batch in one go, and keeps the prompt behind each picture on the chain next to it.

## How it moved

1. `deploy.js` puts the contract on Sepolia.
2. `batchMint.js` mints the five pictures. The images are on IPFS.
3. `approveDeposit.js` lets the bridge take them, then deposits each one.
4. After about 40 minutes, `getBalance.js` counts them on Polygon Amoy.

Here's [the transaction on Etherscan](https://sepolia.etherscan.io/tx/0x1ae1db069c677f0dd1eea06e9ea13ae240b40977894026d1193b2778dc854936), and [a short video walkthrough](https://www.loom.com/share/791f6b6d4cb14392bcdfc593e3dbcc1e).

![The deposit transaction on Etherscan](https://github.com/user-attachments/assets/af384570-d998-44cf-9707-5a41cda77877)
![The transfer details](https://github.com/user-attachments/assets/d7135205-47ee-480b-82d3-d1ee843045c2)

## Try it

```sh
npm install
npm test
```

The tests run on your own machine and need no wallet. To do the real thing, copy `.env.example` to `.env`, fill it in, put your own addresses at the top of the scripts, and run them in the order above:

```sh
npx hardhat run scripts/deploy.js --network sepolia
npx hardhat run scripts/batchMint.js --network sepolia
npx hardhat run scripts/approveDeposit.js --network sepolia
npx hardhat run scripts/getBalance.js --network amoy
```

Only ever use a wallet with no real money in it.

## Where things are

| Path | What it is |
| --- | --- |
| `contracts/StreetNft.sol` | The collection, built on ERC721A for cheap batch minting |
| `scripts/` | The four steps |
| `fxRootContractABI.json` | How to talk to the FxPortal bridge |
| `test/` | Checks on minting, prompts and who's allowed |

Made for the Metacrafters Polygon course.
