import React, { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const TransactionSummary = ({ liveStockData }) => {
  const [summary, setSummary] = useState({});
  const [quantitieSum, setQuantitySum] = useState({});
  const [loading, setLoading] = useState(true);
  const [cN, setCompany] = useState([]);
  const [colors, setColors] = useState({});

  let cValues;
  if (Object.keys(liveStockData).length !== 0 && loading === true) setLoading(false);
  cValues = Object.keys(liveStockData).reduce((acc, companyName) => {
    acc[companyName] = liveStockData[companyName].c;
    return acc;
  }, {});

  useEffect(() => {
    fetch('http://localhost:8080/api/transactions')
      .then((response) => response.json())
      .then((data) => {
        const companySummary = {};
        const qs = {};
        const companyNames = new Set();

        data.forEach((transaction) => {
          const { status, quantity, price, stock } = transaction;
          const companyName = stock.companyName;
          const value = quantity * price;

          if (!companySummary[companyName]) {
            companySummary[companyName] = 0;
            qs[companyName] = 0;
          }

          if (status === 'BOUGHT') {
            companySummary[companyName] -= value;
            qs[companyName] += quantity;
          } else if (status === 'SOLD') {
            companySummary[companyName] += value;
            qs[companyName] -= quantity;
          }

          companyNames.add(companyName);
        });

        setCompany(companyNames);
        setSummary(companySummary);
        setQuantitySum(qs);

        // Generate and set colors only once
        setColors(prevColors => {
          const newColors = {};
          companyNames.forEach(companyName => {
            if (!prevColors[companyName]) {
              newColors[companyName] = getRandomColor();
            }
          });
          return { ...prevColors, ...newColors };
        });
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

  let pieData = Array.from(cN).map((companyName) => {
    const totalValue = summary[companyName];
    const currentPrice = cValues[companyName] || 0;
    const totalImpact = currentPrice * quantitieSum[companyName] + totalValue;
    return {
      name: companyName,
      value: Math.abs(totalImpact),
      totalImpact,
      color: colors[companyName], // Use the stored color
    };
  });
  console.log(pieData)
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const arrow = data.totalImpact > 0 ? '↑' : '↓';
      const arrowColor = data.totalImpact > 0 ? 'green' : 'red';
      return (
        <div className="custom-tooltip" style={{ backgroundColor: '#fff', padding: '10px', border: '1px solid #ccc' }}>
          <p style={{ color: arrowColor }}>
            {`${data.name} : ${data.value.toFixed(2)} `}
            <span style={{ color: arrowColor }}>{arrow}</span>
          </p>
          <p>{`Current Price: ${cValues[data.name]}`}</p>
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return <></>; // Loading indicator
  }

  return (
    <div>
      <div
        style={{
          paddingLeft: '40px',
          textAlign: 'center',       // Center align the title
          fontSize: '24px',          // Font size for the title
          fontWeight: 'bold',        // Bold font for the title
          marginBottom: '10px',      // Space between title and chart
        }}
      >
        Estimates
      </div>
      <PieChart width={400} height={400}>
        <Pie
          data={pieData}
          cx="50%"
          cy="50%"
          label={false}
          outerRadius={150}
          fill="#8884d8"
          dataKey="value"
          nameKey="name"
        >
          {pieData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend />
      </PieChart>
    </div>
  );
};

export default TransactionSummary;
