import React from 'react'
import Authenticator from './screens/userAuthentication/Authenticator'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

export default function App() {
  return (
    <BrowserRouter>
     <Routes>
       <Route path='/' element={ <Authenticator/>}/>
       <Route path='/login' element={ <Navigate to="/"/>}/>       
     </Routes>
    </BrowserRouter>
  )
}
