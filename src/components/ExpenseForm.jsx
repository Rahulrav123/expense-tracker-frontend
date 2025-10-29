import { useState } from "react";
import axios from "axios";

export default function ExpenseForm({ fetchExpenses }) {
  const [form, setForm] = useState({ title: "", amount: "", category: "", date: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(`${import.meta.env.VITE_API_URL}/expenses`, form);
    setForm({ title: "", amount: "", category: "", date: "" });
    fetchExpenses();
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-gray-100 rounded">
      <input placeholder="Title" value={form.title} onChange={e => setForm({...form, title:e.target.value})} />
      <input type="number" placeholder="Amount" value={form.amount} onChange={e => setForm({...form, amount:e.target.value})} />
      <input placeholder="Category" value={form.category} onChange={e => setForm({...form, category:e.target.value})} />
      <input type="date" value={form.date} onChange={e => setForm({...form, date:e.target.value})} />
      <button>Add Expense</button>
    </form>
  );
}
