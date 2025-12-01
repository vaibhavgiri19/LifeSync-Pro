import React, {useEffect, useState} from 'react';
import axios from 'axios';
export default function Dashboard(){
  const [notes,setNotes]=useState([]);
  const [title,setTitle]=useState(''); const [content,setContent]=useState('');
  const token = localStorage.getItem('token');
  const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000', headers: { 'x-auth-token': token } });
  useEffect(()=>{ if(token){ api.get('/api/notes').then(r=>setNotes(r.data)).catch(()=>{}) } },[]);
  const createNote = async e => {
    e.preventDefault();
    try{ const r = await api.post('/api/notes', {title,content}); setNotes([r.data,...notes]); setTitle(''); setContent(''); }catch(err){ alert(err.message) }
  }
  const summarize = async id => {
    try{ const r = await api.post(`/api/notes/${id}/summarize`); alert('Summary:\n'+r.data.summary); }catch(err){ alert(err.message) }
  }
  return (
    <div className='container'>
      <h2>Dashboard</h2>
      <div className='card'>
        <h3>Create Note</h3>
        <form onSubmit={createNote}>
          <label>Title<input value={title} onChange={e=>setTitle(e.target.value)}/></label>
          <label>Content<textarea value={content} onChange={e=>setContent(e.target.value)} rows={6}></textarea></label>
          <button type='submit'>Create</button>
        </form>
      </div>
      <div>
        <h3>Your Notes</h3>
        {notes.map(n=>(
          <div key={n._id} className='card'>
            <strong>{n.title}</strong>
            <p>{n.content.slice(0,180)}</p>
            <button onClick={()=>summarize(n._id)}>AI Summarize</button>
          </div>
        ))}
      </div>
    </div>
  )
}
