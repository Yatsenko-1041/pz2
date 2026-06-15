import { useState } from 'react';

function BookForm({ onAddBook }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;
    
    onAddBook(title, author);
    setTitle('');
    setAuthor('');
  };

  return (
    <form className="library-form" onSubmit={handleSubmit}>
      <input 
        type="text" 
        placeholder="Назва книги" 
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input 
        type="text" 
        placeholder="Автор" 
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <button type="submit" className="btn add-btn">Додати книгу</button>
    </form>
  );
}

export default BookForm;