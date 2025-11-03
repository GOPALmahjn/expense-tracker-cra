import React from 'react';
import Header from './components/Header';
import Balance from './components/Balance';
import TransactionList from './components/TransactionList';
import AddTransaction from './components/AddTransaction';
import './App.css';

export default function App() {
  return (
    <div className="container">
      <Header />
      <Balance />
      <TransactionList />
      <AddTransaction />
    </div>
  );
}
