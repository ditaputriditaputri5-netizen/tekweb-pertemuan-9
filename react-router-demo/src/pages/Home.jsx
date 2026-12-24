import { Link } from 'react-router-dom';

function Home() {
  return (
    <section className="home-page">
      <div className="hero">
        <p className="eyebrow">TEMUKAN BACAAN BARU</p>
        <h1>Perpustakaan kecil untuk ide besar.</h1>
        <p>Jelajahi rekomendasi buku populer Indonesia dari berbagai genre, mulai dari novel, fantasi, hingga pengembangan diri.</p>
        <Link className="primary-button" to="/books">Lihat Semua Buku</Link>
      </div>
      <div className="container feature-grid">
        <article><h2>Curated</h2><p>Pilihan bacaan lintas genre.</p></article>
        <article><h2>Lengkap</h2><p>Informasi penulis, kategori, tahun, dan rating.</p></article>
        <article><h2>Interaktif</h2><p>Navigasi detail buku menggunakan React Router.</p></article>
      </div>
    </section>
  );
}

export default Home;
