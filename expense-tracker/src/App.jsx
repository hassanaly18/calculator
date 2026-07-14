import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpense] = useState([])

  function addExpense(){
    if(title=="" || amount == ""){
      return
    }
    setExpense([
      ...expenses,
      {
        title: title,
        amount: amount
      }
    ])
    setTitle("")
    setAmount("")
  }

  return (
    <div className="container">
      <h1>Expense Tracker</h1>
      <div className="expense-form">
        <input
          type="text"
          placeholder="Expense Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button onClick={addExpense}>Add Expense</button>
      </div>
      <div className="expense-list">
        {
          expenses.map((expense, index) => (
            <div className="expense">
              <h3>{expense.title}</h3>
              <p>${expense.amount}</p>
            </div>
          ))
        }
      </div>
    </div>
  );
};

export default App;
