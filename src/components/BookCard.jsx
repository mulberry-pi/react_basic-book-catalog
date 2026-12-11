import './BookCard.css';

function BookCard({ title, author, pages, cover = "No cover", rating = "Not rated" }) {
  return (
    <div className="book-card">
      <div className="book-cover">{cover}</div>
      <h3>{title}</h3>
      <p>By {author}</p>
      <p><small>{pages} pages</small></p>
      
      <p><strong>Rating: {rating}</strong></p>
    </div>
  );
}

export default BookCard;