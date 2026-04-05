const InsightCards = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <p className="text-sm text-gray-500">Top Spending</p>
        <p className="text-xl font-semibold mt-2">Shopping</p>
        <p className="text-rose-600 text-2xl mt-1">$1,050</p>
      </div>
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <p className="text-sm text-gray-500">Monthly Change</p>
        <p className="text-2xl font-semibold mt-2 text-rose-600">-100.0%</p>
      </div>
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <p className="text-sm text-gray-500">Avg Transaction</p>
        <p className="text-2xl font-semibold mt-2">$205</p>
      </div>
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <p className="text-sm text-gray-500">Savings Rate</p>
        <p className="text-2xl font-semibold mt-2 text-emerald-600">81.6%</p>
      </div>
    </div>
  );
};

export default InsightCards;