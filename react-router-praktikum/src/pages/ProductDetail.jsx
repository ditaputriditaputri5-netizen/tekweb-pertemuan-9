import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  // Data produk (simulasi database)
  const products = [
    { id: 1, name: 'Laptop Gaming', price: 15000000, category: 'Elektronik', image: '/images/laptopgaming.jpeg', description: 'Laptop gaming performa tinggi dengan prosesor terbaru, RAM 16GB, dan GPU dedicated. Cocok untuk gaming dan content creation.', specs: ['Prosesor: Intel i7 Gen 12', 'RAM: 16GB DDR5', 'Storage: 512GB NVMe SSD', 'GPU: RTX 4060'] },
    { id: 2, name: 'Mechanical Keyboard', price: 1200000, category: 'Aksesoris', image: '/images/mechanical-keyboard.jpeg', description: 'Keyboard mekanikal dengan switch Cherry MX Blue, RGB backlight, dan build quality premium.', specs: ['Switch: Cherry MX Blue', 'Layout: Full-size', 'Backlight: RGB per-key', 'Koneksi: USB-C'] },
    { id: 3, name: 'Monitor 4K', price: 5500000, category: 'Elektronik', image: '/images/monitor-4k.jpeg', description: 'Monitor 4K UHD 27 inci dengan panel IPS, akurasi warna tinggi, dan refresh rate 60Hz.', specs: ['Resolusi: 3840x2160', 'Panel: IPS', 'Ukuran: 27 inci', 'Refresh Rate: 60Hz'] },
    { id: 4, name: 'Webcam HD', price: 750000, category: 'Aksesoris', image: '/images/webcam-hd.jpeg', description: 'Webcam Full HD 1080p dengan autofocus dan mikrofon built-in, ideal untuk video call dan streaming.', specs: ['Resolusi: 1080p 30fps', 'Autofocus: Ya', 'Mikrofon: Stereo built-in', 'Koneksi: USB 2.0'] },
    { id: 5, name: 'Mouse Wireless', price: 350000, category: 'Aksesoris', image: '/images/mouse-wireless.jpeg', description: 'Mouse wireless ergonomis dengan sensor optik presisi tinggi dan baterai tahan lama.', specs: ['Sensor: Optik 16000 DPI', 'Koneksi: 2.4GHz Wireless', 'Baterai: 70 jam', 'Tombol: 6 programmable'] },
    { id: 6, name: 'SSD 1TB', price: 1100000, category: 'Storage', image: '/images/ssd-1tb.jpeg', description: 'SSD NVMe M.2 dengan kecepatan baca hingga 3500 MB/s. Upgrade terbaik untuk mempercepat komputer Anda.', specs: ['Kapasitas: 1TB', 'Interface: NVMe M.2', 'Baca: 3500 MB/s', 'Tulis: 3000 MB/s'] },
  ];

  useEffect(() => {
    // Simulasi fetch data berdasarkan ID
    const found = products.find(p => p.id === Number(id));
    setProduct(found || null);
  }, [id]);

  const formatRupiah = (num) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency', currency: 'IDR', minimumFractionDigits: 0
    }).format(num);
  };

  if (!product) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem' }}>
        <h2>Produk tidak ditemukan</h2>
        <p>Produk dengan ID "{id}" tidak ada dalam database.</p>
        <button onClick={() => navigate('/products')} style={{
          marginTop: '1rem', padding: '8px 20px', backgroundColor: '#4299e1',
          color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer'
        }}>
          Kembali ke Daftar Produk
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      {/* Breadcrumb */}
      <p style={{ marginBottom: '1rem', color: '#718096', fontSize: '0.9rem' }}>
        <Link to="/products" style={{ color: '#4299e1' }}>Produk</Link>
        {' > '}
        {product.name}
      </p>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <div style={{
          flex: '1 1 300px',
          height: '300px',
          backgroundColor: '#edf2f7',
          borderRadius: '12px',
          overflow: 'hidden'
        }}>
          <img
            src={product.image}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Detail */}
        <div style={{ flex: '1 1 300px' }}>
          <span style={{
            fontSize: '0.8rem',
            backgroundColor: '#ebf8ff',
            color: '#2b6cb0',
            padding: '4px 12px',
            borderRadius: '12px'
          }}>
            {product.category}
          </span>
          <h1 style={{ margin: '12px 0 8px', fontSize: '1.8rem' }}>{product.name}</h1>
          <p style={{ fontSize: '1.5rem', color: '#38a169', fontWeight: 'bold', marginBottom: '1rem' }}>
            {formatRupiah(product.price)}
          </p>
          <p style={{ lineHeight: 1.7, color: '#4a5568', marginBottom: '1.5rem' }}>
            {product.description}
          </p>

          <h3 style={{ marginBottom: '0.5rem' }}>Spesifikasi</h3>
          <ul style={{ paddingLeft: '1.2rem', lineHeight: 2 }}>
            {product.specs.map((spec, i) => (
              <li key={i}>{spec}</li>
            ))}
          </ul>
        </div>
      </div>

      <button onClick={() => navigate(-1)} style={{
        marginTop: '2rem', padding: '10px 24px', backgroundColor: '#718096',
        color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '1rem'
      }}>
        &larr; Kembali
      </button>
    </div>
  );
}

export default ProductDetail;