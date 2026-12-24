import { useEffect, useState } from 'react';
import BookCard from '../components/BookCard';
import { books } from '../data/books';

function BookList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setItems(books);
      setLoading(false);
    }, 350);

    return () => clearTimeout(timer);
  }, []);

  const filteredBooks = items.filter((book) =>
    `${book.title} ${book.author} ${book.category}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="page container">
      <h1>Katalog Buku</h1>
      <p className="page-intro">Temukan bacaan pilihan berdasarkan judul, penulis, atau kategori.</p>
      <input
        className="search"
        type="search"
        placeholder="Cari buku..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {loading ? (
        <p className="status">Memuat katalog buku...</p>
      ) : filteredBooks.length === 0 ? (
        <p className="status">Buku tidak ditemukan.</p>
      ) : (
        <div className="book-grid">
          {filteredBooks.map((book) => <BookCard key={book.id} book={book} />)}
        </div>
      )}
    </section>
  );
}

export default BookList;
