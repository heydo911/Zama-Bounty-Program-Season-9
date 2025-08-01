import { ethers } from "hardhat";

// Deploy the Privacy DCA Bot contract
async function main() {
  const uniswapAddress = "0xUniswapRouterAddress"; // Replace with actual Uniswap Router address
  const contractFactory = await ethers.getContractFactory("PrivateDCABot");
  const contract = await contractFactory.deploy(uniswapAddress);

  console.log(`PrivateDCABot deployed to: ${await contract.getAddress()}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});