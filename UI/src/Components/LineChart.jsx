import React, { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import axios from 'axios';

Chart.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const chartData = async () => {
  const symbol = 'AAPL';
  const token = 'cqqfe5hr01qnqep1gfh0cqqfe5hr01qnqep1gfhg';
  const url = `https://finnhub.io/api/v1//stock/earnings?symbol=${symbol}&token=${token}`;
  const res = await axios.get(url);
  return res.data;
};

const LineChart = () => {
  const [chartDataState, setChartDataState] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const data = await chartData();

      // Processing the data to fit into the chart
      const labels = data.map(item => item.period);
      const actualEarnings = data.map(item => item.actual);
      const estimatedEarnings = data.map(item => item.estimate);
      const surprises = data.map(item => item.surprise);

      const processedData = {
        labels,
        datasets: [
          {
            label: 'Actual Earnings',
            data: actualEarnings,
            backgroundColor: 'rgba(75,192,192,0.4)',
            borderColor: 'rgba(75,192,192,1)',
            borderWidth: 1,
          },
          {
            label: 'Estimated Earnings',
            data: estimatedEarnings,
            backgroundColor: 'rgba(153,102,255,0.4)',
            borderColor: 'rgba(153,102,255,1)',
            borderWidth: 1,
          },
          {
            label: 'Surprise',
            data: surprises,
            backgroundColor: 'rgba(255,159,64,0.4)',
            borderColor: 'rgba(255,159,64,1)',
            borderWidth: 1,
          },
        ],
      };

      setChartDataState(processedData);
    };

    fetchData();
  }, []);

  if (!chartDataState) return <div>Loading...</div>;

  return (
    <div>
      <h2>Company Earnings Over Time</h2>
      <Bar
        data={chartDataState}
        options={{
          responsive: true,
          plugins: {
            legend: { display: true },
            title: { display: true, text: 'Company Earnings by Quarter' },
          },
        }}
      />
    </div>
  );
};

export default LineChart;
