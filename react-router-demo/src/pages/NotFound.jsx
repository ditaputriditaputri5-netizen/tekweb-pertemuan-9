import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="not-found">
      <h1>404</h1>
      <h2>Halaman tidak ditemukan</h2>
      <p>URL yang Anda buka tidak tersedia di RuangBaca.</p>
      <Link className="primary-button" to="/">Kembali ke Home</Link>
    </section>
  );
}

export default NotFound;
