import React, { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Auth from './pages/Auth.jsx'
import History from './pages/History.jsx'
import Notes from './pages/Notes.jsx'
import Pricing from './pages/Pricing.jsx'
import { getCurrentUser } from './services/api.js';
import { useDispatch,useSelector } from 'react-redux';




export const server_URL = 'http://localhost:8000';



export default function App() {
  const dispatch = useDispatch();
  useEffect(() => {getCurrentUser(dispatch)}, [dispatch]);

  const {userData} = useSelector((state) => state.user);


  return (
    <Routes>
      <Route path='/' element={userData ? <Home /> : <Navigate to="/auth" replace />} />
      <Route path='/auth' element={userData ? <Navigate to="/" replace/> : <Auth />} />
      <Route path='/history' element={userData ? <History /> : <Navigate to="/auth" replace />} />
      <Route path='/notes' element={userData ? <Notes /> : <Navigate to="/auth" replace />} />
      <Route path='/pricing' element={userData ? <Pricing /> : <Navigate to="/auth" replace />} />
      <Route path='*' element={<Navigate to={userData ? '/' : '/auth'} replace />} />

    </Routes>



  )
}
