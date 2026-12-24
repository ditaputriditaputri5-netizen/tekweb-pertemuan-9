import { useEffect, useState } from 'react';

function UserAPI() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users', {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error('Gagal mengambil data user');

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchUsers();
    return () => controller.abort();
  }, []);

  return (
    <section className="page container">
      <h1>Data User dari API</h1>
      <p className="page-intro">
        Data diambil dari JSONPlaceholder menggunakan <code>useEffect</code> dan API <code>fetch</code>.
      </p>

      {loading && <p className="status">Memuat data user...</p>}
      {error && <p className="api-error">Error: {error}</p>}

      {!loading && !error && (
        <div className="user-grid">
          {users.map((user) => (
            <article className="user-card" key={user.id}>
              <div className="user-avatar">{user.name.charAt(0)}</div>
              <div>
                <h2>{user.name}</h2>
                <p>{user.email}</p>
                <p className="user-company">{user.company.name}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default UserAPI;
