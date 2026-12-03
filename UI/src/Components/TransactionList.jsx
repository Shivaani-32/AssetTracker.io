import React, { useState, useEffect } from 'react';
import './TransactionList.css';
import axios from 'axios';

const Transaction = ({ transactions }) => {
    const [selectedCompany, setSelectedCompany] = useState('All');
    const [profitOrLoss, setProfitOrLoss] = useState(0);

    // Get a list of unique company names
    const companyNames = Array.from(new Set(transactions
        .map(transaction => transaction.stock ? transaction.stock.companyName : 'N/A')))
        .filter(companyName => companyName !== 'N/A');

    // Add an option to view all transactions
    companyNames.unshift('All');

    // Filter transactions based on selected company
    const filteredTransactions = selectedCompany === 'All'
        ? transactions
        : transactions.filter(transaction => 
            transaction.stock && transaction.stock.companyName === selectedCompany
        );

    // Calculate profit/loss when selectedCompany changes
    useEffect(() => {
        if (selectedCompany === 'All') {
            // Calculate overall profit/loss for all companies
            const totalBoughtAmount = transactions
                .filter(transaction => transaction.status === 'BOUGHT')
                .reduce((sum, transaction) => sum + (transaction.quantity * transaction.price), 0);
            
            const totalSoldAmount = transactions
                .filter(transaction => transaction.status === 'SOLD')
                .reduce((sum, transaction) => sum + (transaction.quantity * transaction.price), 0);
    
            setProfitOrLoss(totalSoldAmount - totalBoughtAmount);
        } else {
            // Filter transactions for the selected company
            const companyTransactions = transactions.filter(transaction => 
                transaction.stock && transaction.stock.companyName === selectedCompany
            );
    
            const boughtAmount = companyTransactions
                .filter(transaction => transaction.status === 'BOUGHT')
                .reduce((sum, transaction) => sum + (transaction.quantity * transaction.price), 0);
            
            const soldAmount = companyTransactions
                .filter(transaction => transaction.status === 'SOLD')
                .reduce((sum, transaction) => sum + (transaction.quantity * transaction.price), 0);
    
            setProfitOrLoss(soldAmount - boughtAmount);
        }
    }, [selectedCompany, transactions]);
    

    return (
        <div className='body-transaction'>
        <div className="transaction-list-container">
            <h2>Transactions</h2>
            
            {/* Dropdown to select company */}
            <label htmlFor="companyFilter">Filter by Company: </label>
            <select
                id="companyFilter"
                value={selectedCompany}
                onChange={(e) => setSelectedCompany(e.target.value)}
            >
                {companyNames.map((companyName, index) => (
                    <option key={index} value={companyName}>
                        {companyName}
                    </option>
                ))}
            </select>

            {/* Display profit or loss */}
            {/* {(
                <div  style={{ marginLeft: '20px' }}
                    className={`profit-loss-display ${profitOrLoss >= 0 ? 'profit' : 'loss'}`}
                >
                    {profitOrLoss >= 0 ? 'Profit' : 'Loss'}: {Math.abs(profitOrLoss).toFixed(2)}
                </div>
            )} */}

            <table className="transaction-table">
                <thead>
                    <tr>
                        <th>Status</th>
                        <th>Quantity</th>
                        <th>Company</th>
                        <th>Date</th>
                        <th>Price</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredTransactions.map((transaction) => (
                        <tr key={transaction.id}>
                            <td>{transaction.status}</td>
                            <td>{transaction.quantity}</td>
                            <td>{transaction.stock ? transaction.stock.companyName : 'N/A'}</td>
                            <td>{new Date(transaction.date).toLocaleString()}</td>
                            <td>{transaction.price}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        </div>
    );
};

const TransactionList = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Fetch transactions from the API
        axios.get('http://localhost:8080/api/transactions')
            .then(response => {
                setTransactions(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error('There was an error fetching the transactions!', error);
                setError('Failed to fetch transactions.');
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div className="center-container">
            <Transaction transactions={transactions} />
        </div>
    );
};

export default TransactionList;
