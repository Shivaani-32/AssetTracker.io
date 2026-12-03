import { useEffect, useState } from 'react';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import ListStockdata from './Components/Pages/ListStockdata';
import Liststockitem from './Components/Liststockitem';
import { addStock } from './Service/liststock';
import AddStock from './Components/AddStock';
import Boughtstocks from './Components/Boughtstocks';
import PieChart from './Components/PieChart';
import LineChart from './Components/LineChart';
import SellStock from './Components/SellStock';
import TransactionList from './Components/TransactionList';
import Navbar from './Components/Navbar';
import Company from './Components/Graph/Company'; 
import StocksPieChart from './Components/MyStocks';
import Estimates from './Components/Estimates';
import PieDashboard from './Components/PieDashboard';
import StockDisplay from './Components/stockdisplay'

function App() {
  const [liveStockData, setStockData] = useState({});

  useEffect(() => {
    const socket = new WebSocket('ws://localhost:8080/websocket');

    socket.onopen = () => {
      console.log('WebSocket connection established');
    };

    socket.onmessage = (event) => {
      const cleanedStr = event.data.slice(1, -1);
      const result = {};
      const entries = cleanedStr.split(/(?<=\}), (?=\w+)/);
      entries.forEach(entry => {
          const [ticker, dataStr] = entry.split(/=(.+)/);
          // Remove surrounding quotes from dataStr and convert to JSON
          const cleanDataStr = dataStr.replace(/'/g, '"').replace(/([a-zA-Z0-9-_]+):/g, '"$1":'); // Replace keys with quoted keys
          const dataObj = JSON.parse(cleanDataStr);
          // Assign to the result object
          result[ticker] = dataObj;
      });
      setStockData(result)
      console.log(result)
    };

    socket.onclose = () => {
      console.log('WebSocket connection closed');
    };

    socket.onerror = (error) => {
      console.error('WebSocket error:', error);
    };    
  }, []);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<ListStockdata liveStockData={liveStockData} />} />
        <Route path="/dashboard" element={<SellStock liveStockData={liveStockData} />} />
        <Route path="/transactions" element={<TransactionList />} />
        <Route path="/chart" element={<Company />} /> 
        <Route path="/estimates" element={<PieDashboard liveStockData={liveStockData} />} /> 
        <Route path="/graph/:company" element={<StockDisplay />}/>
      </Routes>
    </>
  );
}

export default App;
