import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const MyStocks = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/api/stocks')
      .then(response => {
        const filteredData = response.data.filter(stock => stock.quantity > 0);
        const dataWithColors = filteredData.map(stock => ({
          ...stock,
          color: getRandomColor(),
        }));
        setData(dataWithColors);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
      });
  }, []);

  const getRandomColor = () => {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  return (
    <div>
      <div
        style={{
          paddingLeft: '50px',
          textAlign: 'center',       // Center align the title
          fontSize: '24px',          // Font size for the title
          fontWeight: 'bold',        // Bold font for the title
          marginBottom: '10px',      // Space between title and chart
        }}
      >
        My Holdings
      </div>
    <PieChart width={400} height={400}>
      <Pie
        data={data}
        cx="50%"
        cy="50%"
        labelLine={false}
        label={false}
        outerRadius={150}
        fill="#8884d8"
        dataKey="quantity"
        nameKey="companyName"
      >
        {data.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={entry.color} />
        ))}
      </Pie>
      <Tooltip />
      <Legend />
    </PieChart>
    </div>
  );
};

export default MyStocks;
