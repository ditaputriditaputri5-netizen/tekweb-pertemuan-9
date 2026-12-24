import { useNavigate, useParams, Link } from 'react-router-dom';
import { books } from '../data/books';

function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const book = books.find((item) => item.id === Number(id));

  if (!book) {
    return (
      <section className="page container">
        <h1>Buku tidak ditemukan</h1>
        <p>Data buku dengan ID "{id}" tidak tersedia.</p>
        <button className="secondary-button" onClick={() => navigate('/books')}>Kembali ke Katalog</button>
      </section>
    );
  }

  return (
    <section className="page container">
      <p className="breadcrumb"><Link to="/books">Katalog</Link> / {book.title}</p>
      <div className="detail-card">
        <div className="detail-cover">
          <img
            src={book.image}
            alt={`Sampul buku ${book.title}`}
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&q=80';
            }}
          />
        </div>
        <div className="detail-info">
          <span className="book-category">{book.category}</span>
          <h1>{book.title}</h1>
          <p className="book-author">Penulis: {book.author}</p>
          <p className="detail-description">{book.description}</p>
          <dl className="book-meta">
            <div><dt>Tahun Terbit</dt><dd>{book.year}</dd></div>
            <div><dt>Rating</dt><dd>★ {book.rating}</dd></div>
          </dl>
          <button className="secondary-button" onClick={() => navigate(-1)}>← Kembali</button>
        </div>
      </div>
    </section>
  );
}

export default BookDetail;
