// src/App.jsx
import StudentCard from './StudentCard';
import Counter from './Counter';
import TaskManager from './TaskManager';
import GitHubUser from './GitHubUser';

function App() {
  // ผูกข้อมูลส่วนตัวของคุณเจนกิจ สังสุณี ลงในระบบหลัก
  const myName = "นายเจนกิจ สังสุณี"; 
  const myId = "6720210035";   
  const myMajor = "วิทยาการคอมพิวเตอร์และสารสนเทศ (นิสิตปี 3)";

  // รายชื่อข้อมูลจำลองสำหรับทดสอบระบบ Props
  const students = [
    { id: '64001', name: 'Alice', score: 92, major: 'CS' },
    { id: '64002', name: 'Bob', score: 75, major: 'SE' },
    { id: '64003', name: 'Carol', score: 58, major: 'IT' }
  ];

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif', color: '#1E293B', background: '#F8FAFC', minHeight: '100vh' }}>
      
      {/* แผงข้อมูลส่วนตัวแสดงหัวเว็บเพื่อส่งงาน */}
      <div style={{ background: '#1E293B', padding: '1.8rem', borderRadius: '16px', marginBottom: '2rem', color: 'white', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
        <h1 style={{ margin: '0 0 12px 0', fontSize: '1.8rem', letterSpacing: '0.5px' }}>🚀 Web App Design & Dev — Lab Result</h1>
        <div style={{ borderLeft: '4px solid #3B82F6', paddingLeft: '1rem', marginTop: '1rem' }}>
          <p style={{ margin: '6px 0', fontSize: '1.1rem' }}>ผู้จัดทำ: <strong>{myName}</strong></p>
          <p style={{ margin: '6px 0', fontSize: '1.1rem' }}>รหัสนิสิต: <strong>{myId}</strong></p>
          <p style={{ margin: '6px 0', fontSize: '1.1rem' }}>สาขา: <strong>{myMajor}</strong></p>
          <p style={{ margin: '6px 0', color: '#94A3B8', fontSize: '0.9rem' }}>บันทึกเวลาทำแล็บล่าสุด: {new Date().toLocaleDateString('th-TH')}</p>
        </div>
      </div>
      
      {/* ทำงานร่วมกับ Component 1: Counter */}
      <Counter />
      
      {/* ทำงานร่วมกับ Component 2: Task Manager */}
      <TaskManager />
      
      {/* ทำงานร่วมกับ Component 3: การ์ดนิสิตทดสอบ Props */}
      <div style={{ background: '#ffffff', padding: '1.5rem', borderRadius: '12px', border: '1px solid #E2E8F0', marginBottom: '2rem' }}>
        <h2 style={{ color: '#0F172A', marginTop: 0 }}>3. รายชื่อนิสิตในรายวิชา (Component & Props Test Part 3)</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '1.2rem' }}>
          {students.map(s => (
            <StudentCard key={s.id} name={s.name} id={s.id} score={s.score} major={s.major} />
          ))}
        </div>
      </div>

      {/* ทำงานร่วมกับ Component 4: ดึงข้อมูล GitHub API (Challenge Part 5) */}
      <div style={{ background: '#ffffff', padding: '1.5rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
        <h2 style={{ color: '#0F172A', marginTop: 0 }}>4. ข้อมูลโปรไฟล์จาก GitHub API (Challenge Part 5)</h2>
        <GitHubUser />
      </div>
      
    </div>
  );
}

export default App;