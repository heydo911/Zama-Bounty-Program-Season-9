// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

import "@zama-ai/fhevm/contracts/FHE.sol";
import "./interfaces/IUniswap.sol";

// Main contract for the Privacy DCA Bot
contract PrivateDCABot {
    using FHE for euint32;

    // Struct to store encrypted order details
    struct EncryptedOrder {
        euint32 amount; // Encrypted USDC amount
        euint32 frequency; // Encrypted frequency (e.g., blocks)
        address user; // User address
    }

    EncryptedOrder[] public batchPool; // Pool for batch processing
    uint public batchSize = 10; // Default batch size
    IUniswap public uniswap; // Uniswap interface

    constructor(address _uniswap) {
        uniswap = IUniswap(_uniswap);
    }

    function submitOrder(EncryptedOrder calldata order) public {
        batchPool.push(order);
        if (batchPool.length >= batchSize) {
            executeBatch();
        }
    }

    function executeBatch() private {
        euint32 totalAmount;
        for (uint i = 0; i < batchPool.length; i++) {
            totalAmount = totalAmount + batchPool[i].amount;
        }

        uint decryptedAmount = FHE.decrypt(totalAmount);
        uniswap.swap(decryptedAmount);

        for (uint i = 0; i < batchPool.length; i++) {
            euint32 share = batchPool[i].amount / totalAmount;
            // Distribute ETH to users (simplified)
            payable(batchPool[i].user).transfer(share * address(this).balance);
        }

        delete batchPool;
    }
}