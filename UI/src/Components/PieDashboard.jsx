import React from 'react';
import TransactionSummary from './Estimates';
import MyStocks from './MyStocks';

const Dashboard = ({ liveStockData }) => {
  return (
    <>
    <div style={{height:'40px'}}></div>
    <div style={{ display: 'flex', justifyContent: 'space-around' }}>
      <div style={{ width: '45%' }}>
        <MyStocks />
      </div>
      <div style={{ width: '45%' }}>
        <TransactionSummary liveStockData={liveStockData} />
      </div>
    </div>
    </>
  );
};

export default Dashboard;
