import React from 'react'
import './MainSection.css'
import axios from 'axios'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSnackbar } from 'notistack'

const MainSection = () => {
  const [bookList, setBookList] = React.useState([])
  const [loading, setLoading] = React.useState(true)
  const navigate = useNavigate()
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();
 

  const getAllBooks = async () => {
    try{
      const response = await axios.get('http://localhost:5985/api/books')
      if(response?.data){
        console.log('response of list',response.data)
        setBookList(response.data.data)
        setLoading(false)
      }
    }catch(err){
      console.log('err fetching list',err)
    }
  }

  const deleteHandler = async (id) => {
      setLoading(true)
    try{
      const response = await axios.post('http://localhost:5985/api/removeBook',{id})
      console.log(response.data)

      if(response?.data?.status == 'SUCCESS'){
        enqueueSnackbar(response.data.message,{variant:'success'})
        setTimeout(() => {
         window.location.reload()
        }, 2000);
      }
    }catch(err){
      console.log(err)
    }
  }

  useEffect(()=>{
    getAllBooks()  
  },[])

  return (
    <div style={{paddingTop:'5rem',paddingBottom:'3rem'}}>
   {!loading && <button onClick={()=>navigate('/AddEditbook')} className='new-book'>
        + Add Book
    </button>}
    <div className='mainSection'>
      {!loading && bookList && bookList?.length > 0 && bookList?.map((book,index)=>{
           return <div className='card' key={index}>
            <div className='img-wrapper'>
              <img src={book.image} alt='Uploaded' loading="lazy" />
            </div>
            <p className='book-title'>{book.title}</p>
            <p>${book.price}</p>
            <span className='book-description'>Description: {book.description}</span>  
            <div className='btn-wrapper'>
              <button onClick={()=>navigate(`/AddEditbook`,{state:book})}>
                Update
              </button>
              <button onClick={()=>deleteHandler(book.id)}>
                Delete
              </button>
            </div>
           
           </div>
      })}
      {loading && <h2>Loading...</h2>}
    </div>
    </div>
    
  )
}


export default MainSection