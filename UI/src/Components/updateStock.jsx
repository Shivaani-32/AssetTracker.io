// import React ,{useState,useEffect} from 'react'
// import { useNavigate, useParams } from 'react-router-dom'
// import { updateStock } from '../Service/liststock'

// const UpdateBook = ({onUpdate}) => {
// let navigate=useNavigate()
// let {id}=useParams();
// let [stock,setstock] =useState({companyName:'',purchasedDate:'',qty:0,purchasedPrice:0,status:''});

//   //re-rendering phase
  

  

//    const submitHandler=(event)=>{
//     event.preventDefault()
//     console.log(`book in submit handler ${book.title}`)
//     updateBook(id,status1).then(res=>{onUpdate() ;navigate('/books')});
//       //Triggering parent refresh
    
//    }

//     return (
//         <div className='container m-3'>
//           <h3>Update Book</h3>
//           <form onSubmit={submitHandler}>
//             <div className='m-3'>
//                 <div className='m-5'>
//                     <input type='text' className='form-control' 
//                     name='title' 
//                     value={book.title}
//                     onChange={handleChange}
//                     placeholder='Enter Book Title '/>
    
    
//                 </div>
    
//                 <div className='m-5'>
//                     <input type='text' className='form-control' 
//                     name='dateOfPublishing' 
//                     value={book.dateOfPublishing}
//                     onChange={handleChange}
//                     placeholder='Enter Date Of Publishing'/>
    
    
//                 </div>
//                 <div className='row text-center m-3'>
//                     <div className='col-12'>
//                         <button type='submit'
//                         className='btn btn-primary'>Update Book</button>
//                     </div>
//                 </div>
//             </div>
    
//           </form>
//         </div>
//       )
// }

// export default UpdateBook;