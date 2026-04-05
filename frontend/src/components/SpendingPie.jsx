import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const SpendingPie = () => {
  const data = {
    labels: ['Shopping', 'Food', 'Healthcare', 'Entertainment', 'Transport', 'Bills', 'Education'],
    datasets: [{
      data: [32, 16, 15, 13, 8, 8, 8],
      backgroundColor: ['#3b82f6', '#eab308', '#22c55e', '#ec4899', '#f97316', '#64748b', '#8b5cf6'],
      borderWidth: 5,
      borderColor: '#fff'
    }]
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm xl:col-span-5">
      <h2 className="text-lg font-semibold mb-4">Spending by Category</h2>
      <div className="flex justify-center">
        <Doughnut data={data} options={{ cutout: '70%' }} />
      </div>
    </div>
  );
};

export default SpendingPie;