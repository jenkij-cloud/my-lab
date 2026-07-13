// src/TaskManager.jsx
import { useState, useEffect } from 'react';

function TaskManager() {
  // 💾 1. ใช้ Local Storage มาอ่านข้อมูลเริ่มต้น (ถ้าไม่มีให้ใช้ค่าเริ่มต้น)
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('my-tasks');
    return savedTasks ? JSON.parse(savedTasks) : [
      { id: 1, text: 'เรียน JS', done: true, priority: 'Normal' },
      { id: 2, text: 'เรียน React', done: false, priority: 'High' },
    ];
  });

  const [input, setInput] = useState('');
  const [priority, setPriority] = useState('Normal'); // State เก็บค่าความสำคัญเริ่มต้น
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState('');

  // 💾 2. ใช้ useEffect คอยจับตาดู tasks ถ้ามีการเปลี่ยน ให้เซฟลง Local Storage อัตโนมัติ
  useEffect(() => {
    localStorage.setItem('my-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!input.trim()) {
      setError('กรุณากรอกข้อความ');
      return;
    }
    // เพิ่มฟิลด์ priority เข้าไปในวัตถุ task ใหม่ด้วย
    setTasks(prev => [...prev, { id: Date.now(), text: input.trim(), done: false, priority }]);
    setInput('');
    setError('');
  };

  const toggleTask = (id) =>
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));

  const deleteTask = (id) =>
    setTasks(prev => prev.filter(t => t.id !== id));

  const visible = tasks.filter(t =>
    filter === 'all' ? true : filter === 'done' ? t.done : !t.done
  );

  const doneCount = tasks.filter(t => t.done).length;

  // ฟังก์ชันเลือกสีป้ายตามระดับความสำคัญ
  const getPriorityColor = (p) => {
    if (p === 'High') return '#EF4444';
    if (p === 'Medium') return '#F59E0B';
    return '#64748B';
  };

  return (
    <div style={{ maxWidth: '480px', padding: '1.5rem', background: '#ffffff', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', marginBottom: '1.5rem' }}>
      <h2>📋 Task Manager (Pro Version)</h2>
      <p style={{ color: '#64748B' }}>เสร็จแล้ว {doneCount}/{tasks.length} tasks</p>
      
      {/* Input Form + Priority Selector */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '0.5rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <input 
            value={input} 
            onChange={e => { setInput(e.target.value); setError(''); }} 
            onKeyDown={e => e.key === 'Enter' && addTask()}
            placeholder='Task ใหม่...' 
            style={{ flex: 1, padding: '8px', borderRadius: '6px', border: `2px solid ${error ? '#EF4444' : '#D1D5DB'}` }} 
          />
          <button onClick={addTask} style={{ padding: '8px 16px', background: '#10B981', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>เพิ่ม</button>
        </div>
        
        {/* ช่องเลือก Priority */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
          <span>ความสำคัญ:</span>
          {['Low', 'Normal', 'Medium', 'High'].map(p => (
            <button 
              key={p} 
              onClick={() => setPriority(p)} 
              style={{ padding: '2px 8px', borderRadius: '4px', border: '1px solid #CBD5E1', cursor: 'pointer', background: priority === p ? '#1B2D52' : '#F8FAFC', color: priority === p ? 'white' : '#1E293B' }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      {error && <p style={{ color: '#EF4444', fontSize: '0.85rem', margin: '0 0 0.5rem 0' }}>{error}</p>}

      {/* Filter Buttons */}
      <div style={{ display: 'flex', gap: '0.5rem', margin: '1rem 0' }}>
        {['all', 'done', 'pending'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding: '4px 12px', borderRadius: '20px', cursor: 'pointer', background: filter === f ? '#1B2D52' : '#F1F5F9', color: filter === f ? 'white' : '#64748B', border: 'none' }}>
            {f === 'all' ? 'ทั้งหมด' : f === 'done' ? 'เสร็จแล้ว' : 'รออยู่'}
          </button>
        ))}
      </div>

      {/* Task List */}
      {visible.length === 0 && <p style={{ color: '#94A3B8' }}>ไม่มี task ในหมวดนี้</p>}
      {visible.map(task => (
        <div key={task.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '10px', marginBottom: '6px', borderRadius: '8px', background: task.done ? '#F0FDF4' : '#F8FAFC', border: `1px solid ${task.done ? '#BBF7D0' : '#E2E8F0'}` }}>
          <input type='checkbox' checked={task.done} onChange={() => toggleTask(task.id)} />
          <span style={{ flex: 1, textDecoration: task.done ? 'line-through' : 'none', color: task.done ? '#94A3B8' : '#1B2D52' }}>
            {task.text}
            {/* ป้ายแสดงระดับความสำคัญ */}
            <span style={{ marginLeft: '8px', fontSize: '0.75rem', padding: '2px 6px', borderRadius: '4px', background: getPriorityColor(task.priority), color: 'white' }}>
              {task.priority}
            </span>
          </span>
          <button onClick={() => deleteTask(task.id)} style={{ color: '#EF4444', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.1rem' }}>✕</button>
        </div>
      ))}
    </div>
  );
}

export default TaskManager;