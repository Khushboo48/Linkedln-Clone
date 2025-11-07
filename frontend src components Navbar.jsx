import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  function handleLogout(){
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  }

  return (
    <nav style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 20px', borderBottom:'1px solid #ddd'}}>
      <div><Link to="/feed">LinkedIn Clone</Link></div>
      <div>
        {user ? (
          <>
            <span style={{marginRight:10}}>Hi, {user.name}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/">Login</Link> | <Link to="/signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}
