import React from 'react'
import { useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { getstockByStatus } from '../Service/liststock';
import { useEffect } from 'react';
import { useState } from 'react';
const Liststockitem = () => {
    let  {status}=  useParams();
    let navigate= useNavigate();

    let [st,setst] = useState([])

    useEffect(()=>{
       getstockByStatus((status)).then(res=>setst(res))
    },[status])

  return (
    <div>
    <ul>
        {st.length &&(
            st.map(s => (
                <li key={s.id}>
                    <h4>{s.companyName}</h4>
                    <h4>{s.purchasedate}</h4>
                    <h4>{s.status}</h4>            
                </li>
            ))
        ) }
    </ul>
</div>
  )
}

export default Liststockitem
