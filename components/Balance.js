import React, { useEffect, useState } from 'react';

function getInitialTransactions() {
  try {
    const raw = localStorage.getItem('transactions');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function Balance() {
  const [transactions, setTransactions] = useState(getInitialTransactions);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const amounts = transactions.map(t => t.amount);
  const income = amounts.filter(a => a > 0).reduce((a,b) => a + b, 0);
  const expense = amounts.filter(a => a < 0).reduce((a,b) => a + b, 0);
  const balance = amounts.reduce((a,b) => a + b, 0);

  return (
    <div style={{marginBottom:20}}>
      <h4>Your Balance</h4>
      <h1>₹{balance.toFixed(2)}</h1>

      <div style={{display:'flex', justifyContent:'space-between', marginTop:12}}>
        <div style={{flex:1, padding:12, borderRadius:6, background:'#e6fff2', marginRight:8}}>
          <h5>Income</h5>
          <p>₹{income.toFixed(2)}</p>
        </div>
        <div style={{flex:1, padding:12, borderRadius:6, background:'#fff0f0', marginLeft:8}}>
          <h5>Expense</h5>
          <p>₹{Math.abs(expense).toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}
