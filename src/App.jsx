import { useEffect, useState } from "react";
import axios from "axios";
import ExpenseForm from "./components/ExpenseForm";

export default function App() {
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/expenses`);
    setExpenses(res.data);
  };

  const deleteExpense = async (id) => {
    await axios.delete(`${import.meta.env.VITE_API_URL}/expenses/${id}`);
    fetchExpenses();
  };

  useEffect(() => { fetchExpenses(); }, []);

  const total = expenses.reduce((acc, e) => acc + e.amount, 0);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Expense Tracker</h1>
      <ExpenseForm fetchExpenses={fetchExpenses} />
      <h2 className="mt-4">Total: ₹{total}</h2>
      <ul>
        {expenses.map(e => (
          <li key={e._id}>
            {e.title} - ₹{e.amount} ({e.category})
            <button onClick={() => deleteExpense(e._id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
