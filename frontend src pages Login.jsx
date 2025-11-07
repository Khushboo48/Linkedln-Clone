import React, {useState} from 'react'
import { login } from '../api'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    const res = await login({ email, password });
    if (res.token) {
      localStorage.setItem('token', res.token);
      localStorage.setItem('user', JSON.stringify(res.user));
      nav('/feed');
    } else {
      alert(res.message || 'Login failed');
    }
  }

  return (
    <form onSubmit={submit} style={{maxWidth:400, margin:'auto'}}>
      <h2>Login</h2>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" required /><br/>
      <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" required /><br/>
      <button type="submit">Login</button>
    </form>
  );
}
