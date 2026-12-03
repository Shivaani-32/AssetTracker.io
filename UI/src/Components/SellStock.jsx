import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { getallstocks } from '../Service/liststock';
import { useToast } from '@chakra-ui/react';


const globalStyles = {
    boxSizing: 'border-box',
    margin: 0,
    padding: 0,
    fontFamily: 'Roboto, Arial, sans-serif',
};

// Component Styles
const containerStyle = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '16px',
    margin: '16px',
    backgroundColor: '#f9f9f9',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    flex: '1 1 300px',
    transition: 'transform 0.3s, box-shadow 0.3s',
    height: '400px',
};

const containerHoverStyle = {
    transform: 'scale(1.05)',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
};

const cardContainerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',  // Center items in a row
    alignItems: 'center',      // Center items vertically if necessary
    overflowX: 'auto',
    gap: '26px',
    margin: '50px',
};
const cardContainerStyle1 = {
    display: 'flex',
    flexWrap: 'wrap',
    flexDirection: 'row',  // Display items horizontally
    overflowX: 'auto',  
    gap: '16px',
    marginTop: '50px',
    width:'100px',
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
    textAlign: 'center',
    fontFamily: 'Nunito , sans-serif',
};

const dataStyle = {
    listStyleType: 'none',
    padding: '0',

};

const dataStyle1 = {
    listStyleType: 'none',
    padding: '5 px',
    border:'0.5px dotted gray',
    borderColor:'gray',
    textAlign:'center',

};

const dataItemStyle = {
    marginBottom: '8px',
    fontSize: '16px',
    textAlign: 'center',
    fontFamily: 'Nunito , sans-serif',
    display: 'flex',
    alignItems: 'center',
};

const inputStyle = {
    fontFamily: 'Nunito , sans-serif',
    fontSize: '16px',
    padding: '10px',
    margin: '5px 0',
    border: '1px solid #ddd',
    borderRadius: '4px',
    width: 'calc(100% - 22px)',
    boxSizing: 'border-box',
    transition: 'border-color 0.3s',
};

const inputFocusStyle = {
    borderColor: '#007bff',
};

const separatorStyle = {
    border: '0',
    height: '2px',
    backgroundColor: '#007bff',
    margin: '20px 0',
};

const buttonStyle = {
    backgroundColor: '#007bff',
    border: 'none',
    color: '#fff',
    padding: '10px 20px',
    textAlign: 'center',
    textDecoration: 'none',
    display: 'inline-block',
    fontSize: '16px',
    margin: '4px 2px',
    cursor: 'pointer',
    borderRadius: '4px',
    transition: 'background-color 0.3s, transform 0.2s',
};

const buttonHoverStyle = {
    backgroundColor: '#0056b3',
    transform: 'scale(1.05)',
};

// Arrow Styles
const arrowStyle = {
    fontSize: '20px',
    marginLeft: '8px',
};

const upArrowStyle = {
    ...arrowStyle,
    color: 'green',
};

const downArrowStyle = {
    ...arrowStyle,
    color: 'red',
};

const dropdownStyle = {
    position: 'absolute',
    top: '100%',
    left: 0,
    backgroundColor: '#fff',
    border: '1px solid #ddd',
    borderRadius: '4px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    width: '100%',
    maxHeight: '200px',
    overflowY: 'auto',
    zIndex: 1000,
};

const dropdownItemStyle = {
    padding: '10px',
    cursor: 'pointer',
    borderBottom: '1px solid #ddd',
};

const Dropdown = ({ companies, onSelectCompany }) => (
    <div style={dropdownStyle}>
        {companies.map((company) => (
            <div
                key={company}
                onClick={() => onSelectCompany(company)}
                style={dropdownItemStyle}
            >
                {company}
            </div>
        ))}
    </div>
);

const SellStock = ({ liveStockData }) => {
    const toast = useToast(); // Initialize the toast hook

    const [stocks, setStocks] = useState([]);
    const [quantities, setQuantities] = useState({});
    const [hoveredCompany, setHoveredCompany] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [searchedStock, setSearchedStock] = useState(null);
    const [dropdownVisible, setDropdownVisible] = useState(false);
    let liveData = liveStockData;

    // useEffect(() => {
    //     getallstocks().then(res => setStocks(res));
    // }, []);
    useEffect(() => {
        const fetchStocks = async () => {
            const response = await getallstocks();
            setStocks(response);
        };
    
        fetchStocks();
    }, []);

    useEffect(() => {
        Object.assign(document.body.style, globalStyles);
    }, []);

    const handleChange = (event, company) => {
        const { value } = event.target;
        setQuantities(prev => ({ ...prev, [company]: value }));
    };

    const SellHandler = async (event, company) => {
        event.preventDefault();

        const input = {
            company,
            price: liveData[company]?.c,
            quantity: quantities[company] || 0
        };
        try {
            await axios.post('http://localhost:8080/api/stocks/sell', input);
            const updatedStocks = await getallstocks();
            setStocks(updatedStocks);
            setSearchedStock(null);
            setQuantities({});
             // Reset searched stock


            toast({
                title: 'Stock Sold.',
                description: `${company} stock has been sold successfully.`,
                status: 'success',
                duration: 3000,
                isClosable: true,
            });
            //setQuantities(value);

             // Fetch and update stock data
        } catch (error) {
            console.error("Error selling stock:", error);
            toast({
                title: 'Stock Sold.',
                description: `${company} stock has been sold successfully.`,
                status: 'success',
                duration: 3000,
                isClosable: true,
            });
        }
        
    };

    const handleSearch = () => {
        setDropdownVisible(!dropdownVisible);
    };

    const handleSelectCompany = (company) => {
        setSearchTerm(company);
        setSearchedStock(stocks.find(stock => stock.companyName === company));
        setDropdownVisible(false);
    };

    return (
        <div>
            <div style={{ position: 'relative', marginBottom: '20px' }}>
                <input
                    type="text"
                    placeholder="Search for a company"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onFocus={() => setDropdownVisible(true)}
                    onBlur={() => setTimeout(() => setDropdownVisible(false), 200)} // Delay hiding dropdown to allow click
                    style={inputStyle}
                />
                <button
                    onClick={handleSearch}
                    style={buttonStyle}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = buttonHoverStyle.backgroundColor}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = buttonStyle.backgroundColor}
                    onMouseDown={(e) => e.currentTarget.style.transform = buttonHoverStyle.transform}
                    onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    Search
                </button>
                {dropdownVisible && (
                    <Dropdown
                        companies={stocks.map(stock => stock.companyName)}
                        onSelectCompany={handleSelectCompany}
                    />
                )}
            </div>
            <div>
            
       </div>     {searchedStock && (
                <div
                    key={searchedStock.companyName}
                    style={{
                        ...containerStyle,
                        ...(hoveredCompany === searchedStock.companyName ? containerHoverStyle : {})
                    }}
                    onMouseEnter={() => setHoveredCompany(searchedStock.companyName)}
                    onMouseLeave={() => setHoveredCompany(null)}
                >
                    <div style={headerStyle}></div>
                    <ul style={dataStyle}>
                        <li style={titleStyle}>{searchedStock.companyName}</li>
                        <li style={dataItemStyle}>
                            Current Price:<strong> {liveData[searchedStock.companyName]?.c}</strong>
                        </li>
                        <li style={dataItemStyle}>
                            Daily % Change:<strong> {liveData[searchedStock.companyName]?.dp}</strong>
                            {liveData[searchedStock.companyName]?.dp > 0 && (
                                <span style={upArrowStyle}>&#9650;</span>  // Up arrow
                            )}
                            {liveData[searchedStock.companyName]?.dp < 0 && (
                                <span style={downArrowStyle}>&#9660;</span>  // Down arrow
                            )}
                        </li>
                    </ul>

                    <form onSubmit={(e) => SellHandler(e, searchedStock.companyName)}>
                        <div className='row text-center m-3'>
                            <div className='col-12'>
                                <input
                                    type="number"
                                    name="quantity"
                                    onChange={(e) => handleChange(e, searchedStock.companyName)}
                                    style={inputStyle}
                                    onFocus={(e) => e.target.style.borderColor = inputFocusStyle.borderColor}
                                    onBlur={(e) => e.target.style.borderColor = '#ddd'}
                                    placeholder='Enter Quantity to be sold'
                                    max={searchedStock.quantity}
                                    min="1"
                                    
                                />
                                Available Quantity:
                                <input
                                    type="number"
                                    name="price"
                                    value={stocks.find(stock => stock.companyName === searchedStock.companyName).quantity}
                                    readOnly
                                    style={inputStyle}
                                />
                                <input
                                    type='submit'
                                    className='btn btn-primary'
                                    style={buttonStyle}
                                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = buttonHoverStyle.backgroundColor}
                                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = buttonStyle.backgroundColor}
                                    onMouseDown={(e) => e.currentTarget.style.transform = buttonHoverStyle.transform}
                                    onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                    value="SELL STOCK"
                                />
                            </div>
                        </div>
                    </form>
                </div>
            )}

            <div style={cardContainerStyle}>
                {Object.keys(liveData).length > 0 && Object.keys(liveData).map(company => (
                    <div
                        key={company}
                        style={{
                            
                            ...(hoveredCompany === company ? containerHoverStyle : {})
                        }}
                        onMouseEnter={() => setHoveredCompany(company)}
                        onMouseLeave={() => setHoveredCompany(null)}
                    >
                        <div style={headerStyle}></div>
                        <ul style={dataStyle1}>
                            <li style={titleStyle}>{company}</li>
                            <li style={dataItemStyle}>
                                Current Price:<strong> {liveData[company]?.c}</strong>
                            </li>
                            <li style={dataItemStyle}>
                                Daily % Change:<strong> {liveData[company]?.dp}</strong>
                                {liveData[company]?.dp > 0 && (
                                    <span style={upArrowStyle}>&#9650;</span>  // Up arrow
                                )}
                                {liveData[company]?.dp < 0 && (
                                    <span style={downArrowStyle}>&#9660;</span>  // Down arrow
                                )}
                            </li>
                        </ul>
                    </div>
                ))}
</div>
<div class={cardContainerStyle1}>
                <hr style={separatorStyle} />

                {stocks.length > 0 && stocks.filter(stock => stock.quantity > 0).map(stock => (
                    <div
                        key={stock.companyName}
                        style={{
                            ...containerStyle,
                            ...(hoveredCompany === stock.companyName ? containerHoverStyle : {})
                        }}
                        onMouseEnter={() => setHoveredCompany(stock.companyName)}
                        onMouseLeave={() => setHoveredCompany(null)}
                    > 
                        <div style={headerStyle}></div>
                        <ul style={dataStyle}>
                            <li style={titleStyle}>My Stocks at {stock.companyName}</li>
                            <li style={dataItemStyle}><strong>Company:</strong> {stock.companyName}</li>
                            <li style={dataItemStyle}><strong>Quantity Owned:</strong> {stock.quantity}</li>
                            <li style={dataItemStyle}><strong>Price Per Unit:</strong> {liveData[stock.companyName]?.c}</li>
                        </ul>
                        <form onSubmit={(e) => SellHandler(e, stock.companyName)}>
                            <div className='row text-center m-3'>
                                <div className='col-12'>
                                    <input
                                        type="number"
                                        name="quantity"
                                        value={quantities[stock.companyName] || ''}
                                        onChange={(e) => handleChange(e, stock.companyName)}
                                        placeholder="Quantity"
                                        style={inputStyle}
                                        onFocus={(e) => e.target.style.borderColor = inputFocusStyle.borderColor}
                                        onBlur={(e) => e.target.style.borderColor = '#ddd'}
                                        max={stock.quantity}
                                    min="1"
                                    />
                                    <input
                                        type="number"
                                        name="price"
                                        value={stock.quantity || 0}
                                        readOnly
                                        style={inputStyle}
                                    />
                                    <input
                                        type='submit'
                                        className='btn btn-primary'
                                        style={buttonStyle}
                                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = buttonHoverStyle.backgroundColor}
                                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = buttonStyle.backgroundColor}
                                        onMouseDown={(e) => e.currentTarget.style.transform = buttonHoverStyle.transform}
                                        onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                        value="SELL STOCK"
                                    />
                                </div>
                            </div>
                        </form>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SellStock;
