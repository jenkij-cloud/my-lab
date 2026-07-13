import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  const [show, setShow] = useState(true);
  const [text, setText] = useState('');
  const countColor = count === 0 ? '#647488' : count < 5 ? '#3B82F6' : count < 10 ? '#F59E0B' : '#EF4444';

  return (
    <div style={{ background: '#ffffff', padding: '1.5rem', borderRadius: '12px', border: '1px solid #E2E8F0', marginBottom: '1.5rem' }}>
      <h2 style={{ color: '#0F172A', marginTop: 0 }}>1. ระบบ Counter & Live Preview (Part 4.1)</h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', margin: '1rem 0' }}>
        <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: countColor, border: `2px solid ${countColor}`, padding: '4px 20px', borderRadius: '8px' }}>{count}</div>
        <button onClick={() => setCount(count + 1)} style={{ padding: '8px 16px', background: '#3B82F6', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>เพิ่ม (+)</button>
        <button onClick={() => setCount(0)} style={{ padding: '8px 16px', background: '#94A3B8', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>รีเซ็ต</button>
      </div>
      <div style={{ margin: '1.5rem 0 1rem 0' }}>
        <button onClick={() => setShow(!show)} style={{ padding: '6px 12px', cursor: 'pointer', background: '#F1F5F9', border: '1px solid #CBD5E1', borderRadius: '6px' }}>{show ? 'ซ่อน' : 'แสดง'} แผงข้อความพิเศษ</button>
        {show && <div style={{ padding: '12px', background: '#F0FDF4', borderRadius: '8px', color: '#166534', marginTop: '8px', border: '1px solid #BBF7D0' }}>🎉 <strong>Conditional Rendering สำเร็จ!</strong> แผงควบคุมนี้แสดงผลด้วยเงื่อนไข <code>&&</code> Operator</div>}
      </div>
      <div style={{ marginTop: '1.5rem' }}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="พิมพ์ข้อความทักทายที่นี่..." style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '2px solid #CBD5E1', boxSizing: 'border-box' }} />
        {text && <p style={{ color: '#1E293B', background: '#EFF6FF', padding: '10px', borderRadius: '6px', border: '1px solid #BFDBFE' }}>ตัวอย่างผลลัพธ์: <strong>{text}</strong> 👋</p>}
      </div>
    </div>
  );
}
export default Counter;