import { useState } from 'react';
import BookForm from './BookForm'; 
import BookItem from './BookItem';
import DescriptionModal from './DescriptionModal';
import './App.css';

function App() {
  const [books, setBooks] = useState([
    { id: 1, title: 'Кобзар', author: 'Тарас Шевченко', description: 'Збірка поетичних творів Тараса Шевченка, що заклала основи сучасної української літератури.', favorite: true, read: true, wish: false },
    { id: 2, title: 'Тигролови', author: 'Іван Багряний', description: 'Пригодницький роман про волелюбного українця в сибірській тайзі.', favorite: false, read: false, wish: true }
  ]);

  const [expandedBookIds, setExpandedBookIds] = useState([]);
  const [parsedData, setParsedData] = useState(null);
  const [btnColor, setBtnColor] = useState('#2563eb');

  const [modalData, setModalData] = useState({ isOpen: false, bookId: null, description: '' });

  const handleAddBook = (title, author) => {
    setBooks([...books, { id: Date.now(), title, author, description: '', favorite: false, read: false, wish: false }]);
  };

  const handleSaveDescription = (newDesc) => {
    setBooks(books.map(b => b.id === modalData.bookId ? { ...b, description: newDesc } : b));
    setModalData({ isOpen: false, bookId: null, description: '' });
  };

  const toggleStatus = (id, field) => {
    setBooks(books.map(b => b.id === id ? { ...b, [field]: !b[field] } : b));
  };

  const toggleDescription = (id) => {
    setExpandedBookIds(expandedBookIds.includes(id) ? expandedBookIds.filter(bId => bId !== id) : [...expandedBookIds, id]);
  };

  const handleParseData = () => {
    fetch('/data.json').then(res => res.text()).then(text => setParsedData(JSON.parse(text)));
  };

  const handleFetchColor = () => {
    fetch('/data.json').then(res => res.json()).then(data => data.color && setBtnColor(data.color));
  };

  // Компонент дерева БЕЗ відображення технічного поля "color"
  const RenderTree = ({ data }) => {
    if (typeof data !== 'object' || data === null) return <span className="json-value">{String(data)}</span>;
    
    // Фільтруємо ключі, прибираючи "color"
    const keys = Object.keys(data).filter(key => key !== 'color');

    return (
      <ul className="json-tree">
        {keys.map(k => (
          <li key={k}>
            <span className="json-key">"{k}":</span>{' '}
            {typeof data[k] === 'object' ? (
              <><span className="json-bracket">{"{"}</span><RenderTree data={data[k]} /><span className="json-bracket">{"}"}</span></>
            ) : (
              <RenderTree data={data[k]} />
            )}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="app-layout">
      <main className="app-container">
        {/* Презентаційний банер */}
        <section className="hero-section">
          <h1>Your Library, Organized.<br /><span>Your Stories, Safe.</span></h1>
        </section>

        {/* Каталог книг */}
        <section className="task-section">
          <h2 className="section-title">Каталог книг</h2>
          <BookForm onAddBook={handleAddBook} />
          
          <div className="book-list">
            {books.map(book => (
              <BookItem 
                key={book.id}
                book={book}
                isExpanded={expandedBookIds.includes(book.id)}
                onToggleDesc={toggleDescription}
                onTriggerModal={(id, desc) => setModalData({ isOpen: true, bookId: id, description: desc })}
                onToggleStatus={toggleStatus}
                onDelete={(id) => setBooks(books.filter(b => b.id !== id))}
              />
            ))}
          </div>
        </section>

        <DescriptionModal 
          isOpen={modalData.isOpen}
          initialDescription={modalData.description}
          onClose={() => setModalData({ isOpen: false, bookId: null, description: '' })}
          onSave={handleSaveDescription}
        />

        {/* JSON Парсер */}
        <section className="task-section">
          <h2 className="section-title">Технічний інструментарій: JSON Парсер</h2>
          <button onClick={handleParseData} className="btn parse-btn">Розпарсити дані з data.json</button>
          {parsedData && (
            <div className="json-viewer">
              <span className="json-bracket">{"{"}</span>
              <RenderTree data={parsedData} />
              <span className="json-bracket">{"}"}</span>
            </div>
          )}
        </section>

        {/* Динамічна зміна кольору */}
        <section className="task-section">
          <h2 className="section-title">Завдання на завантаження кольору</h2>
          <button 
            onClick={handleFetchColor} 
            className="btn color-btn" 
            style={{ color: btnColor, borderColor: btnColor }}
          >
            Змінити колір елемента
          </button>
        </section>
      </main>
    </div>
  );
}

export default App;