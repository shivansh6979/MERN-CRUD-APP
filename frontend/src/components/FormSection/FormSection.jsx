import React, { useEffect, useState } from 'react'
import './FormSection.css'
import { useLocation, useNavigate } from 'react-router-dom'
import { useSnackbar } from 'notistack'
import axios from 'axios'
import { isBase64DataURI } from '../../utils'
const FormSection = () => {

  const [data,setData] = useState({
    title:'',
    price:0,
    description:'',
    image:''
  })
  const [loading,setLoading] = useState(false)

  const navigate = useNavigate()
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();
  const location = useLocation()

  const addBook = async() =>{
      setLoading(true)
      const base64Image = await handleImageToBase64(data.image);
      const payload = {...data,image:base64Image}
    try{
      const response = await axios.post('http://localhost:5985/api/addbook',payload)
      console.log(response.data)

      if(response?.data?.status == 'SUCCESS'){
        enqueueSnackbar(response.data.message,{variant:'success'})
        setTimeout(() => {
          navigate('/')
        }, 2500);
      }
    }catch(err){
      console.log(err)
      enqueueSnackbar(error.data.message,{variant:'error'})
    }
  }

   const handleChange = (e) => {
    const { name, value, type, files } = e.target;

    setData(prev => ({
      ...prev,
      [name]: type === 'file' ? files[0] : value 
    }));
  }

  const updateBook = async() => {
    setLoading(true)
    let payload

    if(!isBase64DataURI(data.image)){
      const base64Image = await handleImageToBase64(data.image);
      payload = {...data,image:base64Image}
    }
    else{
      payload = {...data}
    }

    try{
      const response = await axios.post('http://localhost:5985/api/updateBook',payload)
      console.log('Úpdate response',response.data)

      if(response?.data?.status == 'SUCCESS'){
        enqueueSnackbar(response.data.message,{variant:'success'})
        setTimeout(() => {
          navigate('/')
        }, 2500);
      }
    }catch(err){
      console.log(err)
      enqueueSnackbar(err.data.message,{variant:'error'})
    }
  }

  useEffect(() => {
    console.log(location.state)
    if(location?.state){
      setData(location.state)
    }
  }, [])
  return (
    <div className='form-section'>
      <p className='form-heading'>Add Book Details</p>
      <hr/>
      <div className='input-label-wrapper'>
        <div className='label-wrapper'>
          <label>Name :</label>
          <label>Description :</label>
          <label>Price :</label>
          <label>Cover img :</label>
        </div>
        <div className='input-wrapper'>
          <input 
            name='title'  
            value={data.title}  
            className='input-box'   
            type='text' 
            onChange={handleChange}
          />
          <textarea   
            name='description'  
            value={data.description}  
            className='input-box'
            onChange={handleChange}
          />
          <input  
            name='price'  
            value={data.price}  
            className='input-box'   
            type='number'
            onChange={handleChange}
          />
          <input  
            name='image'  
            type='file'
            onChange={handleChange}
          />
        </div>
      </div>
      <div className='btn-wrappers'>
        <button 
          disabled={loading} 
          onClick={()=>{location.state ? updateBook() :addBook()}}>
          {loading ? 'Please wait...' : location.state ? 'Save' : 'Add Book'}
        </button>
        <button onClick={()=>navigate(-1)}>Back</button>
      </div>
    </div>
  )
}

const handleImageToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file); // this converts the file to base64
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};

export default FormSection