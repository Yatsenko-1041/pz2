function BookItem({ book, isExpanded, onToggleDesc, onTriggerModal, onToggleStatus, onDelete }) {
  return (
    <div className="book-item-wrapper">
      <div className="book-card">
        <div className="book-info">
          <h4>{book.title}</h4>
          <p className="author-name">Автор: {book.author}</p>
          
          <div className="info-actions">
            {book.description && (
              <button className="info-toggle-btn" onClick={() => onToggleDesc(book.id)}>
                <span className={`arrow-icon ${isExpanded ? 'open' : ''}`}>▾</span>
                {isExpanded ? 'Сховати опис' : 'Переглянути опис'}
              </button>
            )}
            <button className="add-desc-trigger-btn" onClick={() => onTriggerModal(book.id, book.description)}>
              ✎ Редагувати опис
            </button>
          </div>
        </div>
        
        <div className="book-controls-modern">
          <button 
            className={`status-tag favorite ${book.favorite ? 'active' : ''}`} 
            onClick={() => onToggleStatus(book.id, 'favorite')}
          >
            ★ Вибране
          </button>
          <button 
            className={`status-tag read ${book.read ? 'active' : ''}`} 
            onClick={() => onToggleStatus(book.id, 'read')}
          >
            ✔ Прочитано
          </button>
          <button 
            className={`status-tag wish ${book.wish ? 'active' : ''}`} 
            onClick={() => onToggleStatus(book.id, 'wish')}
          >
            ⏳ Бажаю прочитати
          </button>
          <button className="delete-text-btn" onClick={() => onDelete(book.id)}>
            Видалити
          </button>
        </div>
      </div>

      {isExpanded && book.description && (
        <div className="book-description-panel">
          <p>{book.description}</p>
        </div>
      )}
    </div>
  );
}

export default BookItem;