import React from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'

export default function App(){
  return (
    <div>
      <Navbar />
      <div style={{padding: '20px'}}>
        <Outlet />
      </div>
    </div>
  )
}
