import BookCard from './BookCard';
import { books } from '../data/books';
import './BookList.css';

function BookList() {
  return (
    <div className="book-list">
      {books.map((book) => (
        <BookCard 
          key={book.id}
          title={book.title}
          author={book.author}
          pages={book.pages}
          cover={book.cover}
          rating={book.rating} // <-- Pass the rating here
        />
      ))}
    </div>
  );
}

export default BookList;