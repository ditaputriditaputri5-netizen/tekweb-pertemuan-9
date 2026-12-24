function Home() {
  return (
    <div>
      <section style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '4rem 2rem',
        textAlign: 'center',
        borderRadius: '0 0 24px 24px'
      }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
          Selamat Datang di React Router Demo
        </h1>
        <p style={{ fontSize: '1.2rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto' }}>
          Aplikasi multi-halaman menggunakan React Router DOM. 
          Coba navigasi ke halaman lain menggunakan menu di atas!
        </p>
      </section>

      <section style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ marginBottom: '1rem' }}>Fitur yang Dipelajari</h2>
        <ul style={{ lineHeight: 2, paddingLeft: '1.5rem' }}>
          <li>Client-side routing dengan React Router</li>
          <li>NavLink dengan active styling</li>
          <li>URL parameters untuk halaman dinamis</li>
          <li>useEffect untuk fetch data dari API</li>
          <li>Nested routes dan layout bersama</li>
        </ul>
      </section>
    </div>
  );
}

export default Home;