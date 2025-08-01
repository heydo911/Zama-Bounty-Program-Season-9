// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

// Interface for Uniswap interaction
interface IUniswap {
    function swap(uint amountIn) external;
}