import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
      <h1 style={{ fontSize: '6rem', color: '#e2e8f0', marginBottom: '0' }}>404</h1>
      <h2 style={{ marginBottom: '1rem' }}>Halaman Tidak Ditemukan</h2>
      <p style={{ color: '#718096', marginBottom: '2rem' }}>
        Maaf, halaman yang Anda cari tidak ada.
      </p>
      <Link to="/" style={{
        backgroundColor: '#4299e1',
        color: 'white',
        padding: '10px 24px',
        borderRadius: '6px',
        fontSize: '1rem'
      }}>
        Kembali ke Home
      </Link>
    </div>
  );
}

export default NotFound;