import React, {useState} from 'react';
import axios from 'axios';
export default function Signup(){
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const onSubmit = async e => {
    e.preventDefault();
    try{
      const res = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/signup`, {name,email,password});
      alert('Signed up! token: '+res.data.token);
    }catch(err){ alert(err?.response?.data?.msg || err.message) }
  }
  return (
    <div className='container'>
      <h2>Signup</h2>
      <form onSubmit={onSubmit} className='card'>
        <label>Name<input value={name} onChange={e=>setName(e.target.value)} required/></label>
        <label>Email<input value={email} onChange={e=>setEmail(e.target.value)} required/></label>
        <label>Password<input type='password' value={password} onChange={e=>setPassword(e.target.value)} required/></label>
        <button type='submit'>Signup</button>
      </form>
    </div>
  )
}
