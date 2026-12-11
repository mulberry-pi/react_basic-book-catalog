import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import SearchForm from './components/SearchForm';
import BookList from './components/BookList';
import Modal from './components/Modal';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      
      <div className="main-layout">
        <Sidebar />
        <div className="content-area">
          <SearchForm />
          <BookList />
        </div>
      </div>

      <Modal title="Book Details" text="This is where the description would go." />
    </div>
  );
}

export default App;