// frontend/src/pages/MindMapPage.jsx
import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function MindMapPage(){
  const [maps, setMaps] = useState([]);
  const [topic, setTopic] = useState('');

  useEffect(()=> { load(); }, []);

  async function load(){
    try { const res = await api.get('/api/mindmap'); setMaps(res.data); } catch(e){ console.error(e) }
  }

  async function gen(e){
    e.preventDefault();
    try {
      const res = await api.post('/api/mindmap/generate', { topic });
      setMaps([res.data, ...maps]); setTopic('');
    } catch(e){ alert('Generate failed') }
  }

  return (
    <div className="container">
      <h2>Mind Maps</h2>
      <div className="card">
        <form onSubmit={gen}>
          <label>Topic<input value={topic} onChange={e=>setTopic(e.target.value)} required/></label>
          <button type='submit'>Generate Map (AI)</button>
        </form>
      </div>

      {maps.map(m=>(
        <div className="card" key={m._id}>
          <strong>{m.topic}</strong>
          <pre style={{whiteSpace:'pre-wrap', fontSize:13}}>{JSON.stringify({nodes:m.nodes, edges:m.edges}, null, 2)}</pre>
        </div>
      ))}
    </div>
  );
}
