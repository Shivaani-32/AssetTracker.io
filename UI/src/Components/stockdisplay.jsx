import React from 'react'
import StockChart from './chart'
import { useParams } from 'react-router';
import { useState } from 'react';
const getStartDate = (period) => {
    const today = new Date();
    let startDate;
  
    switch (period) {
      case '1month':
        startDate = new Date(today.setMonth(today.getMonth() - 1));
        break;
      case '3months':
        startDate = new Date(today.setMonth(today.getMonth() - 3));
        break;
      case '6months':
        startDate = new Date(today.setMonth(today.getMonth() - 6));
        break;
      case '1year':
        startDate = new Date(today.setFullYear(today.getFullYear() - 1));
        break;
      default:
        startDate = today;
    }
  
    return startDate.toISOString().split('T')[0];
  };
  
  const getEndDate = () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return yesterday.toISOString().split('T')[0];
  };
  
  
  

const Stockdisplay = () => {
    const [period, setPeriod] = useState('1month'); // Default period

    // Calculate end date as yesterday
    const endDate = getEndDate();
    // Calculate start date based on selected period
    const startDate = getStartDate(period);
  
    let  {company}=  useParams();
console.log(company);
  return (
    <div>
      <label>Select Period: </label>
        <select onChange={(e) => setPeriod(e.target.value)} value={period}>
          <option value="1month">Last 1 Month</option>
          <option value="3months">Last 3 Months</option>
          <option value="6months">Last 6 Months</option>
          <option value="1year">Last 1 Year</option>
        </select>
    
      <StockChart ticker={company} startDate={startDate} endDate={endDate} />
    </div>
  )
}

export default Stockdisplay
