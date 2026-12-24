function About() {
  return (
    <section className="page container narrow">
      <h1>Tentang RuangBaca</h1>
      <p className="page-intro">RuangBaca adalah website katalog buku sederhana yang dibuat sebagai tugas Praktikum React Router.</p>
      <div className="about-card">
        <h2>Tujuan Website</h2>
        <p>Website ini membantu pengguna melihat daftar buku serta membaca informasi detail setiap judul dalam navigasi satu halaman aplikasi.</p>
        <h2>Pembuat</h2>
        <p>Website ini dibuat oleh mahasiswa sebagai demonstrasi nested route, NavLink, useParams, useNavigate, dan useEffect.</p>
      </div>
    </section>
  );
}

export default About;
