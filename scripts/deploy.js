const hre = require("hardhat");

async function main() {
  const PrivacyDCABot = await hre.ethers.getContractFactory("PrivacyDCABot");
  const privacyDCABot = await PrivacyDCABot.deploy();

  await privacyDCABot.deployed();

  console.log("PrivacyDCABot deployed to:", privacyDCABot.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});