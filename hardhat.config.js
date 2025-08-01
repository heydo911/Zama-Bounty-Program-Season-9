const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });
const { HardhatUserConfig } = require("hardhat/config");
require("@nomicfoundation/hardhat-toolbox");
require("@zama-ai/fhevm-hardhat-plugin");

// Hardhat configuration for the Privacy DCA Bot
const config = {
  solidity: "0.8.28",
  networks: {
    sepolia: {
      url: process.env.SEPOLIA_RPC_URL,
      accounts: [process.env.PRIVATE_KEY],
    },
  },
};

module.exports = config;