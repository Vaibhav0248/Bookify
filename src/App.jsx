import React from 'react'
import { Route, Routes} from "react-router-dom"

//Components
import MyNavbar from './component/Navbar'
//Pages
import RegisterPage from './Pages/Register'
import LoginPage from './Pages/Login'
import ListingPage from './Pages/List'
import HomePage from './Pages/Home'
import BookDetail from './Pages/Detail'
import Vieworders from './Pages/Vieworders'
import ViewOrderDetails from './Pages/ViewOrderDetails'
//css
import "bootstrap/dist/css/bootstrap.min.css"
import './App.css'
import Dashboard from './Pages/Dashboard'

function App() {
  
  return (
    <div className='container'>
        <MyNavbar />
        <Routes>
          <Route path= "/" element={<HomePage />} />
          <Route path="/about" element={<h1>About</h1>} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path='/logout' element={<Dashboard />} ></Route>
          <Route path="/book/list" element={<ListingPage />} />
          <Route path="/book/view/:bookId" element={<BookDetail />} />
          <Route path="/books/orders/:bookId" element={<ViewOrderDetails />} />
          <Route path="/book/orders" element={<Vieworders />} />
        </Routes>
      
    </div>
  )
}

export default App
