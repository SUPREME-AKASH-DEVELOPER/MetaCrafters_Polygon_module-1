require("@nomicfoundation/hardhat-ethers");
require("@nomicfoundation/hardhat-chai-matchers");
require("dotenv").config();

// The key stays in .env, which git ignores. Without one, everything still runs on the local test chain.
const accounts = process.env.WALLET_PRIVATE_KEY ? [process.env.WALLET_PRIVATE_KEY] : [];

module.exports = {
  solidity: "0.8.20",
  networks: {
    sepolia: { url: process.env.SEPOLIA_URL || "", accounts },
    amoy: { url: process.env.AMOY_URL || "", accounts },
  },
};
