import React, { useState } from 'react';
import { ethers } from 'ethers';
import { FHE } from '@zama-ai/fhevm-js';

// OrderForm component for submitting encrypted DCA orders
function OrderForm() {
  const [amount, setAmount] = useState('');
  const [frequency, setFrequency] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contractAddress = "0xYourContractAddress"; // Replace with actual contract address
    const contractABI = []; // Replace with contract ABI
    const contract = new ethers.Contract(contractAddress, contractABI, signer);

    // Encrypt order parameters using FHE
    const encryptedAmount = FHE.encrypt32(amount);
    const encryptedFrequency = FHE.encrypt32(frequency);

    // Submit encrypted order to the contract
    await contract.submitOrder({
      amount: encryptedAmount,
      frequency: encryptedFrequency,
      user: signer.address,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="USDC Amount"
      />
      <input
        type="number"
        value={frequency}
        onChange={(e) => setFrequency(e.target.value)}
        placeholder="Frequency (blocks)"
      />
      <button type="submit">Submit Order</button>
    </form>
  );
}

export default OrderForm;