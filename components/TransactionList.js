import React, { useEffect, useState } from 'react';

function getInitialTransactions() {
  try {
    const raw = localStorage.getItem('transactions');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function TransactionList() {
  const [transactions, setTransactions] = useState(getInitialTransactions);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const deleteTransaction = id => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <div style={{marginBottom:16}}>
      <h3>History</h3>
      <ul style={{listStyle:'none', padding:0}}>
        {transactions.length === 0 && <li style={{color:'#666'}}>No transactions yet</li>}
        {transactions.map(t => (
          <li key={t.id} style={{
            display:'flex', justifyContent:'space-between', padding:8, marginTop:8,
            borderRight: `5px solid ${t.amount >= 0 ? '#2ecc71' : '#e74c3c'}`,
            background:'#fafafa', borderRadius:6
          }}>
            <span>{t.text}</span>
            <span>₹{t.amount.toFixed(2)}</span>
            <button onClick={() => deleteTransaction(t.id)} style={{marginLeft:8}}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
