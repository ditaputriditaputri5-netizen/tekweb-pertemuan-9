import { useState, useEffect } from 'react';

function UserAPI() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => {
        if (!res.ok) throw new Error('Gagal mengambil data');
        return res.json();
      })
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ textAlign: 'center', padding: '2rem' }}>Memuat data...</p>;
  if (error) return <p style={{ textAlign: 'center', padding: '2rem', color: 'red' }}>Error: {error}</p>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ marginBottom: '1rem' }}>Data User dari API</h1>
      <p style={{ color: '#718096', marginBottom: '1.5rem' }}>
        Data diambil dari JSONPlaceholder API menggunakan useEffect.
      </p>
      <div style={{ display: 'grid', gap: '1rem' }}>
        {users.map(user => (
          <div key={user.id} style={{
            backgroundColor: 'white',
            padding: '1rem 1.5rem',
            borderRadius: '8px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <h3 style={{ marginBottom: '4px' }}>{user.name}</h3>
              <p style={{ color: '#718096', fontSize: '0.9rem' }}>{user.email}</p>
            </div>
            <span style={{
              backgroundColor: '#ebf8ff',
              color: '#2b6cb0',
              padding: '4px 12px',
              borderRadius: '12px',
              fontSize: '0.8rem'
            }}>
              {user.company.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserAPI;