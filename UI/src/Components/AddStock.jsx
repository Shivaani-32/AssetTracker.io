
// // import React,{useState} from 'react'
// // import { useNavigate } from 'react-router-dom'
// // import { addStock } from '../Service/liststock'

// //   const AddStock = ({onAdd}) => {
// //     const [stock,setstock]=useState({companyName:'',purchasedDate:'',qty:0,purchasedPrice:0,status:''})
// //     const [liveData, setLiveData] = useState({}); // Object to hold live data for different companies

// //     useEffect(() => {
// //         getallstocks().then(res => setStocks(res));
// //     }, []);
    
// //     // Fetch live data for multiple companies
// //     const fetchLiveData = async () => {
// //         const companies = ["MSFT", "AAPL", "GOOGL", "AMZN", "TSLA"];
// //         const liveDataPromises = companies.map(company => getallstockslive(company));
        
// //         const responses = await Promise.all(liveDataPromises);
        
// //         const newLiveData = {};
// //         companies.forEach((company, index) => {
// //             newLiveData[company] = responses[index];
// //         });
        
// //         setLiveData(newLiveData);
// //     };


   
// //     const [error, setError] = useState('');
// //     let navigate= useNavigate('')
    
// //    const handleChange=(event)=>{
// //     let {name,value} =event.target
// //     let newStock = {...stock,[name]:value}

// //     setstock(newStock)
// //    }

   
// //    //form submission

// //    const submitHandler=(event)=>{
// //     event.preventDefault();
// //     if(stock.companyName === ''){setError('Company is required')} else
// //     addStock(stock).then(res=>{onAdd();navigate('/')});

// //      //Trigger refresh in parent component
// //    }

// //   return (
    
// //     <div className='container m-3'>
// //       <h3>Add Stock</h3>
// //       <form onSubmit={submitHandler}>
// //         <div className='m-3'>
// //             <div className='m-5'>
// //                 <input type='text' className='form-control' 
// //                 name='companyName' 
// //                 value={stock.companyName}
// //                 onChange={handleChange}
// //                 placeholder='Enter Company Name'/>


// //             </div>
// //             {error && <p style={{color:'red'}}>{error}</p>}

// //             <div className='m-5'>
// //                 <input type='text' className='form-control' 
// //                 name='purchasedDate' 
// //                 value={stock.purchasedDate}
// //                 onChange={handleChange}
// //                 placeholder='Enter Publish Date'/>


// //             </div>
// //             <div className='m-5'>
// //                 <input type='number' className='form-control' 
// //                 name='qty' 
// //                 value={stock.qty}
// //                 onChange={handleChange}
// //                 placeholder='quantity'/>


// //             </div>
// //             <div className='m-5'>
// //                 <input type='number' className='form-control' 
// //                 name='purchasedPrice' 
// //                 value={stock.purchasedPrice}
// //                 onChange={handleChange}
// //                 placeholder='Enter Price'/>


// //             </div>
// //             <div className='m-5'>
// //                 <input type='text' className='form-control' 
// //                 name='status' 
// //                 value={stock.status}
// //                 onChange={handleChange}
// //                 placeholder='Enter Status'/>


// //             </div>
// //             <div className='row text-center m-3'>
// //                 <div className='col-12'>
// //                     <button type='submit'
// //                     className='btn btn-primary'>BUY STOCK</button>
// //                 </div>
// //             </div>
// //         </div>

// //       </form>
// //     </div>
// //   )
// // }


// // export default AddStock;
// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { addStock, getallstockslive } from '../Service/liststock';

// const AddStock = ({ onAdd }) => {
//     const [stock, setStock] = useState({
//         companyName: '',
//         purchasedDate: '',
//         qty: 0,
//         purchasedPrice: 0,
//         status: ''
//     });
//     const [liveData, setLiveData] = useState({});
//     const [error, setError] = useState('');
//     const navigate = useNavigate();
    
//     // Fetch live data for multiple companies
//     useEffect(() => {
//         const fetchLiveData = async () => {
//             const companies = ["MSFT", "AAPL", "GOOGL", "AMZN", "TSLA"];
//             const liveDataPromises = companies.map(company => getallstockslive(company));
            
//             const responses = await Promise.all(liveDataPromises);
            
//             const newLiveData = {};
//             companies.forEach((company, index) => {
//                 newLiveData[company] = responses[index];
//             });
            
//             setLiveData(newLiveData);
//         };

//         fetchLiveData();
//     }, []);

//     const handleChange = (event) => {
//         const { name, value } = event.target;
//         setStock({ ...stock, [name]: value });
//     };

//     const submitHandler = (event) => {
//         event.preventDefault();
//         if (stock.companyName === '') {
//             setError('Company name is required');
//         } else {
//             addStock(stock).then(() => {
//                 onAdd(); // Trigger refresh in parent component
//                 navigate('/');
//             });
//         }
//     };

//     return (
//         <div>
//             {/* Display live data for the stock being added */}
//             {liveData[stock.companyName] && (
//                 <div style={containerStyle}>
//                     <div style={headerStyle}>
//                         <div style={titleStyle}>{stock.companyName}</div>
//                     </div>
//                     <ul style={dataStyle}>
//                         <li style={dataItemStyle}><strong>Current Price:</strong> {liveData[stock.companyName].c}</li>
//                         <li style={dataItemStyle}><strong>Change:</strong> {liveData[stock.companyName].d}</li>
//                         <li style={dataItemStyle}><strong>Percentage Change:</strong> {liveData[stock.companyName].dp}%</li>
//                         <li style={dataItemStyle}><strong>Timestamp:</strong> {new Date(liveData[stock.companyName].t * 1000).toLocaleString()}</li>
//                     </ul>
//                 </div>
//             )}

//             <div className='container m-3'>
//                 <h3>Add Stock</h3>
//                 <form onSubmit={submitHandler}>
//                     <div className='m-3'>
//                         <div className='m-5'>
//                             <input
//                                 type='text'
//                                 className='form-control'
//                                 name='companyName'
//                                 value={stock.companyName}
//                                 onChange={handleChange}
//                                 placeholder='Enter Company Name'
//                             />
//                         </div>
//                         {error && <p style={{ color: 'red' }}>{error}</p>}

//                         <div className='m-5'>
//                             <input
//                                 type='text'
//                                 className='form-control'
//                                 name='purchasedDate'
//                                 value={stock.purchasedDate}
//                                 onChange={handleChange}
//                                 placeholder='Enter Purchase Date'
//                             />
//                         </div>
//                         <div className='m-5'>
//                             <input
//                                 type='number'
//                                 className='form-control'
//                                 name='qty'
//                                 value={stock.qty}
//                                 onChange={handleChange}
//                                 placeholder='Quantity'
//                             />
//                         </div>
//                         <div className='m-5'>
//                             <input
//                                 type='number'
//                                 className='form-control'
//                                 name='purchasedPrice'
//                                 value={stock.purchasedPrice}
//                                 onChange={handleChange}
//                                 placeholder='Enter Price'
//                             />
//                         </div>
//                         <div className='m-5'>
//                             <input
//                                 type='text'
//                                 className='form-control'
//                                 name='status'
//                                 value={stock.status}
//                                 onChange={handleChange}
//                                 placeholder='Enter Status'
//                             />
//                         </div>
//                         <div className='row text-center m-3'>
//                             <div className='col-12'>
//                                 <button type='submit' className='btn btn-primary'>BUY STOCK</button>
//                             </div>
//                         </div>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// // Inline styles
// const containerStyle = {
//     border: '1px solid #ddd',
//     borderRadius: '8px',
//     padding: '16px',
//     margin: '16px',
//     backgroundColor: '#f9f9f9',
//     boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
//     flex: '1 1 300px',
// };

// const headerStyle = {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: '12px',
// };

// const titleStyle = {
//     fontSize: '18px',
//     fontWeight: 'bold',
//     color: '#333',
// };

// const dataStyle = {
//     listStyleType: 'none',
//     padding: '0',
// };

// const dataItemStyle = {
//     marginBottom: '8px',
//     fontSize: '16px',
// };

// export default AddStock;
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { addStock} from '../Service/liststock';

const AddStock = ({ onAdd }) => {
    const [stock, setStock] = useState({
        companyName: '',
        purchasedDate: '',
        qty: 0,
        purchasedPrice: 0,
        status: ''
    });
    const [liveData, setLiveData] = useState({});
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // Fetch live data for multiple companies
    useEffect(() => {
        // const fetchLiveData = async () => {
        //     const companies = ["MSFT", "AAPL", "GOOGL", "AMZN", "TSLA"];
        //     const liveDataPromises = companies.map(company => getallstockslive(company));
            
        //     try {
        //         const responses = await Promise.all(liveDataPromises);
        //         const newLiveData = {};
        //         companies.forEach((company, index) => {
        //             newLiveData[company] = responses[index];
        //         });
        //         setLiveData(newLiveData);
        //     } catch (err) {
        //         console.error('Error fetching live data:', err);
        //     }
        // };

        // fetchLiveData();
    }, []);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setStock({ ...stock, [name]: value });
    };

    const submitHandler = (event) => {
        event.preventDefault();
        if (stock.companyName === '') {
            setError('Company name is required');
        } else {
            addStock(stock).then(() => {
                onAdd(); // Trigger refresh in parent component
                navigate('/');
            });
        }
    };

    return (
        <div>
            {/* Display live data for the stock being added */}
            {stock.companyName && liveData[stock.companyName] && (
                <div style={containerStyle}>
                    <div style={headerStyle}>
                        <div style={titleStyle}>{stock.companyName}</div>
                    </div>
                    <ul style={dataStyle}>
                        <li style={dataItemStyle}><strong>Current Price:</strong> {liveData[stock.companyName].c}</li>
                        <li style={dataItemStyle}><strong>Change:</strong> {liveData[stock.companyName].d}</li>
                        <li style={dataItemStyle}><strong>Percentage Change:</strong> {liveData[stock.companyName].dp}%</li>
                        <li style={dataItemStyle}><strong>Timestamp:</strong> {new Date(liveData[stock.companyName].t * 1000).toLocaleString()}</li>
                    </ul>
                </div>
            )}

            <div className='container m-3'>
                <h3>Add Stock</h3>
                <form onSubmit={submitHandler}>
                    <div className='m-3'>
                        <div className='m-5'>
                            <input
                                type='text'
                                className='form-control'
                                name='companyName'
                                value={stock.companyName}
                                onChange={handleChange}
                                placeholder='Enter Company Name'
                            />
                        </div>
                        {error && <p style={{ color: 'red' }}>{error}</p>}

                        <div className='m-5'>
                            <input
                                type='text'
                                className='form-control'
                                name='purchasedDate'
                                value={stock.purchasedDate}
                                onChange={handleChange}
                                placeholder='Enter Purchase Date'
                            />
                        </div>
                        <div className='m-5'>
                            <input
                                type='number'
                                className='form-control'
                                name='qty'
                                value={stock.qty}
                                onChange={handleChange}
                                placeholder='Quantity'
                            />
                        </div>
                        <div className='m-5'>
                            <input
                                type='number'
                                className='form-control'
                                name='purchasedPrice'
                                value={stock.purchasedPrice}
                                onChange={handleChange}
                                placeholder='Enter Price'
                            />
                        </div>
                        <div className='m-5'>
                            <input
                                type='text'
                                className='form-control'
                                name='status'
                                value={stock.status}
                                onChange={handleChange}
                                placeholder='Enter Status'
                            />
                        </div>
                        <div className='row text-center m-3'>
                            <div className='col-12'>
                                <button type='submit' className='btn btn-primary'>BUY STOCK</button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

// Inline styles
const containerStyle = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '16px',
    margin: '16px',
    backgroundColor: '#f9f9f9',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    flex: '1 1 300px',
};

const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px',
};

const titleStyle = {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#333',
};

const dataStyle = {
    listStyleType: 'none',
    padding: '0',
};

const dataItemStyle = {
    marginBottom: '8px',
    fontSize: '16px',
};

export default AddStock;
