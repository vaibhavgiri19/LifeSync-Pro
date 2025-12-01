// frontend/src/pages/HabitsPage.jsx
import React, { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function HabitsPage(){
  const [habits, setHabits] = useState([]);
  const [habitName, setHabitName] = useState('');

  useEffect(()=> { load(); }, []);

  async function load(){
    try { const res = await api.get('/api/habits'); setHabits(res.data); } catch(e){ console.error(e) }
  }

  async function add(e){
    e.preventDefault();
    try { const res = await api.post('/api/habits', { habitName, frequency: 'daily' }); setHabits([res.data, ...habits]); setHabitName(''); } catch(e){ alert('Create failed') }
  }

  async function logHabit(id){
    try { const res = await api.post(`/api/habits/${id}/log`); setHabits(habits.map(h => h._id === id ? res.data : h)); } catch(e){ alert('Log failed') }
  }

  return (
    <div className="container">
      <h2>Habits</h2>
      <div className="card">
        <form onSubmit={add}>
          <label>Habit<input value={habitName} onChange={e=>setHabitName(e.target.value)} required/></label>
          <button type='submit'>Add Habit</button>
        </form>
      </div>

      <div>
        {habits.map(h=>(
          <div key={h._id} className="card">
            <strong>{h.habitName}</strong>
            <p>Streak: {h.streak || 0} | Logs: {h.log?.length || 0}</p>
            <button onClick={()=>logHabit(h._id)}>Log Today</button>
          </div>
        ))}
      </div>
    </div>
  );
}
