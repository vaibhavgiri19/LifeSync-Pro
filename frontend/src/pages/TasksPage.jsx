// frontend/src/pages/TasksPage.jsx
import React, { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function TasksPage(){
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');

  useEffect(()=> { fetchTasks(); }, []);

  async function fetchTasks(){
    try {
      const res = await api.get('/api/tasks');
      setTasks(res.data);
    } catch (e) {
      console.error(e);
      alert('Load tasks failed');
    }
  }

  async function addTask(e){
    e.preventDefault();
    try {
      const res = await api.post('/api/tasks', { title, priority });
      setTasks([res.data, ...tasks]);
      setTitle(''); setPriority('medium');
    } catch(e) { alert('Create failed'); }
  }

  async function breakdown(taskId){
    try {
      const res = await api.post(`/api/tasks/${taskId}/breakdown`);
      alert('Subtasks created: ' + res.data.subtasks.map(s => s.title).join(', '));
      fetchTasks();
    } catch(e){ alert('Breakdown failed'); }
  }

  return (
    <div className="container">
      <h2>Tasks</h2>
      <div className="card">
        <form onSubmit={addTask}>
          <label>Title<input value={title} onChange={e=>setTitle(e.target.value)} required/></label>
          <label>Priority
            <select value={priority} onChange={e=>setPriority(e.target.value)}>
              <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
            </select>
          </label>
          <button type="submit">Add Task</button>
        </form>
      </div>

      <div>
        {tasks.map(t=>(
          <div key={t._id} className="card">
            <strong>{t.title} </strong> <small>({t.priority})</small>
            <div>
              <button onClick={()=>breakdown(t._id)}>AI Breakdown</button>
            </div>
            {t.subtasks && t.subtasks.length>0 && (
              <ul>
                {t.subtasks.map((s,i)=>(<li key={i}>{s.title} - {s.done ? '✓' : '✗'}</li>))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
