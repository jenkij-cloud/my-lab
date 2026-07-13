function StudentCard({ name, id, score, major }) {
  const grade = score >= 80 ? 'A' : score >= 70 ? 'B' : score >= 60 ? 'C' : 'F';
  const color = grade === 'A' ? '#10B981' : grade === 'B' ? '#3B82F6' : grade === 'C' ? '#F59E0B' : '#EF4444';
  
  return (
    <div style={{ border: `2px solid ${color}`, borderRadius: '12px', padding: '1.2rem', width: '240px', background: '#ffffff' }}>
      <h3 style={{ margin: '0 0 8px 0', color: '#1E293B' }}>{name}</h3>
      <p style={{ margin: '4px 0', color: '#64748B', fontSize: '0.9rem' }}>รหัส: {id}</p>
      <p style={{ margin: '4px 0', color: '#64748B', fontSize: '0.9rem' }}>สาขา: {major}</p>
      <div style={{ background: color, color: 'white', padding: '6px 14px', borderRadius: '20px', display: 'inline-block', fontWeight: 'bold', marginTop: '12px', fontSize: '0.85rem' }}>
        เกรด {grade} ({score} คะแนน)
      </div>
    </div>
  );
}
export default StudentCard;