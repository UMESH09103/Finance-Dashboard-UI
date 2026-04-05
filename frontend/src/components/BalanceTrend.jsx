import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip);

const BalanceTrend = () => {
  const data = {
    labels: ['Feb 1', 'Feb 10', 'Feb 20', 'Feb 28', 'Mar 8', 'Mar 15', 'Mar 22', 'Mar 27', 'Apr 1'],
    datasets: [{
      label: 'Balance',
      data: [5200, 4800, 4500, 9200, 9800, 9500, 9200, 9100, 14525],
      borderColor: '#3b82f6',
      tension: 0.4,
      borderWidth: 3,
      pointRadius: 0,
    }]
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm xl:col-span-7">
      <h2 className="text-lg font-semibold mb-4">Balance Trend</h2>
      <Line data={data} options={{ plugins: { legend: { display: false } } }} />
    </div>
  );
};

export default BalanceTrend;