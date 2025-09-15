import { useState } from 'react'
import './App.css'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import {BrowserRouter,Route, Routes} from 'react-router-dom'
import FormSection from './components/FormSection/FormSection'
import MainSection from './components/MainSection/MainSection'
import BookList from './pages/BookList'
import AddUpdate from './pages/AddUpdate'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{width:'100vw'}}>
    <BrowserRouter>
     <Header/>
      <Routes>
        <Route path='/AddEditbook' element={<AddUpdate/>}/>
        <Route path='/' element={<BookList/>}/>
      </Routes>
     <Footer/>
    </BrowserRouter>
    </div>
  )
}

export default App
