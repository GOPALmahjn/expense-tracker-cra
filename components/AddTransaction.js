import React, { useState, useEffect } from 'react';

function getInitialTransactions() {
  try {
    const raw = localStorage.getItem('transactions');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function AddTransaction() {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [transactions, setTransactions] = useState(getInitialTransactions);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const onSubmit = e => {
    e.preventDefault();
    const amt = parseFloat(amount);
    if (!text || isNaN(amt)) {
      alert('Please enter valid text and amount');
      return;
    }
    const newTransaction = {
      id: Date.now(),
      text,
      amount: amt
    };
    setTransactions([newTransaction, ...transactions]);
    setText('');
    setAmount('');
  };

  return (
    <div>
      <h3>Add new transaction</h3>
      <form onSubmit={onSubmit} style={{display:'flex', flexDirection:'column', gap:8}}>
        <input placeholder="Enter text..." value={text} onChange={e=>setText(e.target.value)} />
        <input placeholder="Amount (use negative for expense, e.g. -200)" value={amount} onChange={e=>setAmount(e.target.value)} />
        <button type="submit" style={{padding:8, borderRadius:6}}>Add transaction</button>
      </form>
    </div>
  );
}
