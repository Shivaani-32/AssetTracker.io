import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { getallstocks } from '../../Service/liststock';
import { NavLink } from 'react-router-dom';
import { Card } from 'react-bootstrap';
import axios from 'axios';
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
    flexDirection: 'row',  // Display items horizontally
    overflowX: 'auto',  
    gap: '16px',
    marginTop: '50px',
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



// const ListStockdata = ({liveStockData}) => {
//     const navigate = useNavigate();
//     const [stocks, setStocks] = useState([]);
//     let liveData = liveStockData
//     const [quantities, setQuantities] = useState({}); // State for quantities by company

//     useEffect(() => {
//         getallstocks().then(res => setStocks(res));
//     }, []);

//     const handleChange = (event, company) => {
//         const { value } = event.target;
//         setQuantities(prev => ({ ...prev, [company]: value }));
//     };

//     const submitHandler = async (event, company) => {
//         event.preventDefault();
//         const input = {
//             company,
//             price: liveData[company]?.c * (quantities[company] || 0),
//             quantity: quantities[company] || 0
//         };
//         console.log(input);
//         const response = await axios.post('http://localhost:8080/api/stocks/buy', input);
//         console.log(response.data);
//         window.location.reload();
//     };

//     const SellHandler = async (event,company) => {
//         const input = {
//             company,
//             price: liveData[company]?.c * (quantities[company] || 0),
//             quantity: quantities[company] || 0
//         };
//         console.log(input);
//         const response = await axios.post('http://localhost:8080/api/stocks/sell', input);
//         console.log(response.data);
//         window.location.reload();
//     };

//     // const containerStyle = {
//     //     border: '1px solid #ddd',
//     //     borderRadius: '8px',
//     //     padding: '16px',
//     //     margin: '16px',
//     //     backgroundColor: '#f9f9f9',
//     //     boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
//     //     flex: '1 1 300px',
//     // };

//     // const cardContainerStyle = {
//     //     display: 'flex',
//     //     flexWrap: 'wrap',
//     //     gap: '16px',
//     // };

//     // const headerStyle = {
//     //     display: 'flex',
//     //     justifyContent: 'space-between',
//     //     alignItems: 'center',
//     //     marginBottom: '12px',
//     // };

//     // const titleStyle = {
//     //     fontSize: '18px',
//     //     fontWeight: 'bold',
//     //     color: '#333',
//     // };

//     // const dataStyle = {
//     //     listStyleType: 'none',
//     //     padding: '0',
//     // };

//     // const dataItemStyle = {
//     //     marginBottom: '8px',
//     //     fontSize: '16px',
//     // };

//     return (
//         <div>
//             {/*<div style={cardContainerStyle}>
//                 {stocks.length > 0 && stocks.map(s => (
//                     <div key={s.id} style={containerStyle}>
//                         <h4>{s.company}</h4>
//                         <h4>{s.quantity}</h4>
//                         <h4>{s.status}</h4>
//                         <NavLink to={`/stocks/status/${s.status}`}>
//                             <h4>{s.companyName}</h4>
//                         </NavLink>                        
//                     </div>
//                 ))}
//                 </div>*/}
//             <div>
//                 <h4>Live Data for All Companies:</h4>
//                 <div style={cardContainerStyle}>
//                     {Object.keys(liveData).length > 0 && Object.keys(liveData).map(company => (
//                         // <div key={company} style={containerStyle}>
//                         //     <div style={headerStyle}>
//                         //         <div style={titleStyle}>Live Stock Data for {company}</div>
//                         //     </div>
//                         //     <ul style={dataStyle}>
//                         //         <li style={dataItemStyle}><strong>Current Price:</strong> {liveData[company].c}</li>
//                         //         <li style={dataItemStyle}><strong>Change:</strong> {liveData[company].d}</li>
//                         //         <li style={dataItemStyle}><strong>Percentage Change:</strong> {liveData[company].dp}%</li>
//                         //         <li style={dataItemStyle}><strong>Timestamp:</strong> {new Date(liveData[company].t * 1000).toLocaleString()}</li>
//                         //     </ul>
//                         <div>
//                             <Card className="text-center">
//       <Card.Header>Live Stock Data for {company}</Card.Header>
//       <Card.Body  style={{ fontFamily: 'Nunito, sans-serif' }}>
//         <Card.Text style={{ fontFamily: 'Nunito, sans-serif' }}>
// <strong>Current Price:</strong> {liveData[company].c}</Card.Text>
//          <Card.Text><strong>Change:</strong> {liveData[company].d}
//         </Card.Text>
//  <Card.Text>
// <strong>Percentage Change:</strong> {liveData[company].dp}% {liveData[company]?.dp > 0 && (
//                                     <span style={upArrowStyle}>&#9650;</span>  // Up arrow
//                                 )}
//                                 {liveData[company]?.dp < 0 && (
//                                     <span style={downArrowStyle}>&#9660;</span>  // Down arrow
//                                 )}
                    
// </Card.Text>
//          <Card.Text><strong>Timestamp:</strong> {new Date(liveData[company].t * 1000).toLocaleString()}
//         </Card.Text>
//         <form onSubmit={(e) => submitHandler(e, company)}>
//                                 <div className='row text-center m-3'>
//                                     <div className='col-12'>
//                                         <input
//                                             type="text"
//                                             value={company}
//                                             readOnly
//                                         /><br></br>
//                                         <input
//                                             type="number"
//                                             name="quantity"
//                                             value={quantities[company] || ''}
//                                             onChange={(e) => handleChange(e, company)}
//                                             placeholder="Quantity"
//                                         /><br/>
//                                         <input
//                                             type="hidden"
//                                             name="price"
//                                             value={liveData[company]?.c || 0}
//                                             readOnly
//                                         /><br/>
//                                         <input type='submit' className='btn btn-primary' value="BUY STOCK" />
//                                     </div>
//                                 </div>
//                             </form>

//       </Card.Body>
//     </Card>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default ListStockdata;
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChartLine } from '@fortawesome/free-solid-svg-icons';
import SearchBar from '../Helper/SearchBar';
import { Button, Modal, ModalOverlay, ModalContent, ModalHeader, ModalFooter, ModalBody, useDisclosure } from '@chakra-ui/react';
import CompanyCard from './Cards';
import { Toast } from '@chakra-ui/react';
import { useToast } from '@chakra-ui/react';


const ListStockdata = ({ liveStockData }) => {
    const [stocks, setStocks] = useState([]);
    let liveData = liveStockData;
    const [quantities, setQuantities] = useState({});
    const toast = useToast();


    useEffect(() => {
        getallstocks().then(res => setStocks(res));
    }, []);

    const handleChange = (event, company) => {
        const { value } = event.target;
        setQuantities(prev => ({ ...prev, [company]: value }));
    };

    const submitHandler = async (event, company) => {
        event.preventDefault();
        const input = {
            company,
            price: liveData[company]?.c,
            quantity: quantities[company] || 0
        };
        console.log(input);
        try{
        const response = await axios.post('http://localhost:8080/api/stocks/buy', input);
        
    
        console.log(response.data);
        setQuantities({});

        toast({
            title: 'Success',
            description: `Successfully bought shares of ${company}.`,
            status: 'success',
            duration: 2000,
            isClosable: true,
          });
        }catch (error) {
            console.error('Failed to submit the buy request', error);
            toast({
              title: 'Error',
              description: 'Failed to submit the buy request.',
              status: 'error',
              duration: 2000,
              isClosable: true,
            });
          }
    };

    const sliderSettings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
    };
    const [selectedSymbol, setSelectedSymbol] = useState('');
  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleSelect = (symbol) => {
    axios.post("http://localhost:8080/api/stocks/update",{
        "name":symbol
    })
    setSelectedSymbol(symbol);
    onOpen(); 
  };

    return (
        <div>
            {/* Container for the Image Slider */}
            <div style={{ width: '100%', margin: '0 auto', padding: '20px', boxSizing: 'border-box' }}>
                <Slider {...sliderSettings}>
                    <div>
                        <img src="/bg1.png" alt="Image 1" style={{ width: '100%', height: '500px' }} />
                    </div>
                    <div>
                        <img src="/newimage2.jpg" alt="Image 2" style={{ width: '100%', height: '550px' }} />
                    </div>
                    <div>
                        <img src="/image.png" alt="Image 2" style={{ width: '100%', height: '500px' }} />
                    </div>
                    
                </Slider>
            </div>

            {/* Stock Data */}
            <div>
            <SearchBar onSelect={handleSelect} />
            <Modal isOpen={isOpen} onClose={onClose} size="xl">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>{selectedSymbol} Stock</ModalHeader>
          <ModalBody>
            {selectedSymbol && <CompanyCard symbol={selectedSymbol} />}
          </ModalBody>
          <ModalFooter>
            <Button colorScheme="blue" mr={3} onClick={onClose}>
              Close
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

                <h4>Live Data for All Companies:</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                    {Object.keys(liveData).length > 0 && Object.keys(liveData).map(company => (
                        <div key={company}>
                            <Card className="text-center">
                                <Card.Header>Live Stock Data for {company}</Card.Header>
                                <Card.Body style={{ fontFamily: 'Nunito, sans-serif' }}>
                                    <Card.Text><strong>Current Price:</strong> {liveData[company].c}<NavLink to={`/graph/${company}`}>
                                        <FontAwesomeIcon icon={faChartLine} /></NavLink></Card.Text>
                                    <Card.Text><strong>Change:</strong> {liveData[company].d}</Card.Text>
                                    <Card.Text>
                                        <strong>Percentage Change:</strong> {liveData[company].dp}% {liveData[company]?.dp > 0 && (
                                            <span style={{ color: 'green' }}>&#9650;</span>  // Up arrow
                                        )}
                                        {liveData[company]?.dp < 0 && (
                                            <span style={{ color: 'red' }}>&#9660;</span>  // Down arrow
                                        )}
                                    </Card.Text>
                                    <Card.Text><strong>Timestamp:</strong> {new Date(liveData[company].t * 1000).toLocaleString()}</Card.Text>
                                    <form onSubmit={(e) => submitHandler(e, company)}>
                                        <div className='row text-center m-3'>
                                            <div className='col-12'>
                                                <input
                                                    type="text"
                                                    value={company}
                                                    readOnly
                                                /><br />
                                                <input
                                                    type="number"
                                                    name="quantity"
                                                    value={quantities[company] || ''}
                                                    onChange={(e) => handleChange(e, company)}
                                                    placeholder="Quantity"
                                                /><br />
                                                <input
                                                    type="hidden"
                                                    name="price"
                                                    value={liveData[company]?.c || 0}
                                                    readOnly
                                                /><br />
                                                <input type='submit' className='btn btn-primary' value="BUY STOCK" />
                                            </div>
                                        </div>
                                    </form>
                                </Card.Body>
                            </Card>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ListStockdata;

