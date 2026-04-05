import { useState } from 'react';

const AddTransactionModal = ({ isOpen, onClose, onSave, transaction }) => {
  const [form, setForm] = useState({
    date: transaction?.date || "2026-04-05",
    type: transaction?.type || "expense",
    category: transaction?.category || "Shopping",
    amount: transaction?.amount || "",
    desc: transaction?.desc || ""
  });

  if (!isOpen) return null;

  const handleSave = () => {
    onSave({ ...form, amount: parseFloat(form.amount) });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl w-full max-w-md mx-4">
        <div className="p-8">
          <h3 className="text-2xl font-semibold mb-6">
            {transaction ? "Edit Transaction" : "Add New Transaction"}
          </h3>

          <div className="space-y-5">
            <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} className="w-full px-4 py-3 border rounded-2xl" />
            
            <div className="grid grid-cols-2 gap-4">
              <select value={form.type} onChange={e => setForm({...form, type: e.target.value})} className="w-full px-4 py-3 border rounded-2xl">
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
              <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="w-full px-4 py-3 border rounded-2xl">
                {["Shopping","Food","Salary","Freelance","Transport","Entertainment","Bills","Education"].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <input type="number" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} placeholder="Amount" className="w-full px-4 py-3 border rounded-2xl" />
            <input type="text" value={form.desc} onChange={e => setForm({...form, desc: e.target.value})} placeholder="Description" className="w-full px-4 py-3 border rounded-2xl" />
          </div>
        </div>

        <div className="border-t flex">
          <button onClick={onClose} className="flex-1 py-6 text-gray-500 hover:bg-gray-50 rounded-bl-3xl">Cancel</button>
          <button onClick={handleSave} className="flex-1 py-6 bg-blue-600 text-white rounded-br-3xl">Save Transaction</button>
        </div>
      </div>
    </div>
  );
};

export default AddTransactionModal;