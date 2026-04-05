const SummaryCards = ({ transactions }) => {
  const income = transactions.filter(t => t.type === 'income').reduce((a, b) => a + b.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((a, b) => a + b.amount, 0);
  const balance = income - expense;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <p className="text-gray-500">Total Balance</p>
        <p className="text-4xl font-semibold mt-3">${balance.toLocaleString()}</p>
        <p className="text-emerald-600 text-sm mt-2">↑ 4.48% vs last month</p>
      </div>
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <p className="text-gray-500">Total Income</p>
        <p className="text-4xl font-semibold mt-3 text-emerald-600">${income.toLocaleString()}</p>
        <p className="text-emerald-600 text-sm mt-2">↑ 31.5% vs last month</p>
      </div>
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <p className="text-gray-500">Total Expenses</p>
        <p className="text-4xl font-semibold mt-3 text-rose-600">${expense.toLocaleString()}</p>
        <p className="text-rose-500 text-sm mt-2">↓ 18.0% vs last month</p>
      </div>
    </div>
  );
};

export default SummaryCards;