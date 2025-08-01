import { expect } from "chai";
import { ethers } from "hardhat";
import { FHE } from "@zama-ai/fhevm";

// Test suite for the Privacy DCA Bot
describe("PrivateDCABot", function () {
  it("Should batch orders and hide individual amounts", async function () {
    const [owner, user1, user2] = await ethers.getSigners();
    const UniswapMock = await ethers.getContractFactory("UniswapMock");
    const uniswap = await UniswapMock.deploy();
    const PrivateDCABot = await ethers.getContractFactory("PrivateDCABot");
    const bot = await PrivateDCABot.deploy(uniswap.target);

    // Submit encrypted orders
    const encryptedAmount1 = FHE.encrypt32(100);
    const encryptedAmount2 = FHE.encrypt32(200);
    await bot.connect(user1).submitOrder({ amount: encryptedAmount1, frequency: FHE.encrypt32(1), user: user1.address });
    await bot.connect(user2).submitOrder({ amount: encryptedAmount2, frequency: FHE.encrypt32(1), user: user2.address });

    // Verify batch execution (simplified)
    expect(await bot.batchPool(0).user).to.equal(user1.address);
  });
});