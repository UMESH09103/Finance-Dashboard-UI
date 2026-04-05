import { Edit2, Trash2, Download } from 'lucide-react';

const TransactionsTable = ({ transactions, role, onAdd, onEdit, onDelete, searchTerm, setSearchTerm, onExport }) => {
  return (
    <div className="mt-10 bg-white rounded-3xl shadow-sm overflow-hidden">
      <div className="px-8 py-6 border-b flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-2xl font-semibold">Transactions</h2>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-3 bg-gray-100 rounded-2xl w-full md:w-80 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button onClick={onExport} className="flex items-center gap-2 px-5 py-3 border rounded-2xl hover:bg-gray-50">
            <Download size={18} /> Export
          </button>

          <button onClick={onAdd} className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-2xl hover:bg-blue-700">
            Add Transaction
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-gray-500 text-sm border-b">
              <th className="px-8 py-5">Date</th>
              <th className="px-8 py-5">Type</th>
              <th className="px-8 py-5">Category</th>
              <th className="px-8 py-5">Amount</th>
              <th className="px-8 py-5">Description</th>
              <th className="px-8 py-5 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {transactions.map(tx => (
              <tr key={tx.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-8 py-5">{tx.date}</td>
                <td className="px-8 py-5">
                  <span className={`px-4 py-1 text-xs rounded-full ${tx.type === 'income' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                    {tx.type}
                  </span>
                </td>
                <td className="px-8 py-5">{tx.category}</td>
                <td className={`px-8 py-5 font-medium ${tx.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {tx.type === 'income' ? '+' : '-'}${tx.amount}
                </td>
                <td className="px-8 py-5 text-gray-600">{tx.desc}</td>
                <td className="px-8 py-5 text-center">
                  {role === "admin" && (
                    <>
                      <button onClick={() => onEdit(tx)} className="text-blue-600 hover:text-blue-800 mr-4">
                        <Edit2 size={18} />
                      </button>
                      <button onClick={() => onDelete(tx.id)} className="text-rose-600 hover:text-rose-800">
                        <Trash2 size={18} />
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionsTable;