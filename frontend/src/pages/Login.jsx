import React, {useState} from 'react';
import axios from 'axios';
export default function Login(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const onSubmit = async e => {
    e.preventDefault();
    try{
      const res = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/login`, {email,password});
      alert('Logged in! token: '+res.data.token);
      localStorage.setItem('token', res.data.token);
    }catch(err){ alert(err?.response?.data?.msg || err.message) }
  }
  return (
    <div className='container'>
      <h2>Login</h2>
      <form onSubmit={onSubmit} className='card'>
        <label>Email<input value={email} onChange={e=>setEmail(e.target.value)} required/></label>
        <label>Password<input type='password' value={password} onChange={e=>setPassword(e.target.value)} required/></label>
        <button type='submit'>Login</button>
      </form>
    </div>
  )
}
