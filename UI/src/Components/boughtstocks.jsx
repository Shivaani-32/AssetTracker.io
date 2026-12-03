import React, { useState } from 'react'
import { getstockByStatus } from '../Service/liststock'
import { updateStock } from '../Service/liststock'
import { useNavigate } from 'react-router-dom'

const Boughtstocks = ({status}) => {
    const[ans,setans]=useState([])
    let navigate=useNavigate();
    getstockByStatus((status)).then(res=>setans(res))
    const updateStatus = (id) => {
        updateStock(id, "SOLD").then(res => {
            navigate("/bought");
            window.location.reload(); 
        });
    };
  return (
    <div>
    <table border="1" cellPadding="10" cellSpacing="0" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
            <tr>
                <th>Company Name</th>
                <th>Purchase Date</th>
                <th>Quantity</th>
                <th>Pruchased Price</th>
                <th>Status</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            {ans.length > 0 ? (
                ans.map(s => (
                    <tr key={s.id}>
                        <td>{s.companyName}</td>
                        <td>{s.purchasedDate}</td>
                        <td>{s.quantity}</td>
                        <td>{s.purchasedPrice}</td>


                        <td>{s.status}</td>
                        <td>
                            <button
                                type="button"
                                onClick={() => updateStatus(s.id)}
                                style={{ backgroundColor: 'red', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
                            >
                                SELL
                            </button>
                        </td>
                    </tr>
                ))
            ) : (
                <tr>
                    <td colSpan="4">No records found</td>
                </tr>
            )}
        </tbody>
    </table>
</div>
  )
}

export default Boughtstocks
