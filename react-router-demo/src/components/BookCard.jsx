import { Link } from 'react-router-dom';

function BookCard({ book }) {
  return (
    <article className="book-card">
      <div className="book-cover">
        <img
          src={book.image}
          alt={`Sampul buku ${book.title}`}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=500&q=80';
          }}
        />
      </div>
      <div className="book-card-body">
        <span className="book-category">{book.category}</span>
        <h2>{book.title}</h2>
        <p className="book-author">oleh {book.author}</p>
        <p className="book-rating">★ {book.rating}</p>
        <Link className="primary-button" to={`/books/${book.id}`}>Lihat Detail</Link>
      </div>
    </article>
  );
}

export default BookCard;
