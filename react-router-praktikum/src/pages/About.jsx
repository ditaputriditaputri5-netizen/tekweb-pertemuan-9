function About() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ marginBottom: '1rem' }}>Tentang Kami</h1>
      <p style={{ lineHeight: 1.8, marginBottom: '1rem' }}>
        Ini adalah halaman About dari aplikasi demo React Router. 
        Aplikasi ini dibuat sebagai bagian dari praktikum mata kuliah 
        Teknologi Web untuk mempelajari konsep routing di React.
      </p>
      <p style={{ lineHeight: 1.8 }}>
        React Router memungkinkan kita membuat aplikasi Single Page Application 
        (SPA) yang memiliki navigasi seperti website multi-halaman, 
        tetapi tanpa melakukan reload seluruh halaman.
      </p>
    </div>
  );
}

export default About;