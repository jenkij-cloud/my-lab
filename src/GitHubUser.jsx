// src/GitHubUser.jsx
import { useState, useEffect } from 'react';

function GitHubUser() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // ลิงก์ตรงกับ Username GitHub ของคุณเจนกิจเรียบร้อยครับ
  const username = "jenkij-cloud"; 

  useEffect(() => {
    setLoading(true);
    // ดึงข้อมูลสดๆ จาก GitHub API
    fetch(`https://api.github.com/users/${username}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('ไม่พบข้อมูลผู้ใช้บน GitHub');
        }
        return response.json();
      })
      .then(data => {
        setUserData(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [username]);

  if (loading) return <p style={{ color: '#64748B' }}>🔄 กำลังเชื่อมต่อและดึงโปรไฟล์จาก GitHub API...</p>;
  if (error) return <p style={{ color: '#EF4444', fontWeight: 'bold' }}>❌ เกิดข้อผิดพลาด: {error}</p>;

  return (
    <div style={{ background: '#0F172A', color: '#F8FAFC', padding: '1.5rem', borderRadius: '12px', maxWidth: '360px', marginTop: '1rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
      <h3 style={{ marginTop: 0, borderBottom: '1px solid #334155', paddingBottom: '0.5rem', color: '#3B82F6' }}>🐙 GitHub Profile Status</h3>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginTop: '1rem' }}>
        <img src={userData.avatar_url} alt="avatar" style={{ width: '70px', height: '70px', borderRadius: '50%', border: '2px solid #3B82F6' }} />
        <div>
          <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{userData.name || userData.login}</h4>
          <p style={{ margin: '4px 0', color: '#94A3B8', fontSize: '0.85rem' }}>@{userData.login}</p>
        </div>
      </div>

      <p style={{ fontSize: '0.9rem', margin: '1.2rem 0', color: '#CBD5E1', lineHeight: '1.4' }}>
        <strong>Bio:</strong> {userData.bio || 'ไม่ได้ลงข้อมูลคำอธิบายประวัติไว้'}
      </p>

      <div style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem', background: '#1E293B', padding: '10px', borderRadius: '8px', justifyContent: 'space-around' }}>
        <div>📁 Repos: <strong style={{ color: '#3B82F6' }}>{userData.public_repos}</strong></div>
        <div>👥 Followers: <strong style={{ color: '#10B981' }}>{userData.followers}</strong></div>
        <div>🤝 Following: <strong style={{ color: '#F59E0B' }}>{userData.following}</strong></div>
      </div>
    </div>
  );
}

export default GitHubUser;