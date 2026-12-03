import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Line } from 'react-chartjs-2';
import { Chart, CategoryScale, LinearScale, LineElement, PointElement, Title, Tooltip, Legend } from 'chart.js';

// Register the required components for Chart.js
Chart.register(CategoryScale, LinearScale, LineElement, PointElement, Title, Tooltip, Legend);

const StockChart = ({ ticker, startDate, endDate }) => {
  const [chartData, setChartData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const apiKey = 'vB9hduiQmwRfxIkpPAUlHzLPaE3keUMc'; // Replace with your actual API key
      const url = `https://api.polygon.io/v2/aggs/ticker/${ticker}/range/1/day/${startDate}/${endDate}?adjusted=true&sort=asc&apiKey=${apiKey}`;

      try {
        const response = await axios.get(url);
        const data = response.data.results;

        if (data && Array.isArray(data)) {
          const labels = data.map(entry => new Date(entry.t).toLocaleDateString());
          const closingPrices = data.map(entry => entry.c);

          setChartData({
            labels,
            datasets: [
              {
                label: `${ticker} Closing Prices`,
                data: closingPrices,
                borderColor: 'rgba(75,192,192,1)',
                backgroundColor: 'rgba(75,192,192,0.2)',
                fill: true,
              },
            ],
          });
        } else {
          setError('No data available for the specified range.');
        }
      } catch (error) {
        setError('Error fetching stock data.');
        console.error('Error fetching stock data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [ticker, startDate, endDate]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!chartData || !chartData.labels) return <p>No data available to display</p>;

  return (
    <div style={{width:'500%',height:'500px',margin:'0 auto'}}>
      <h2>{ticker} Stock Prices</h2>
      <Line data={chartData} />
    </div>
  );
};

export default StockChart;
