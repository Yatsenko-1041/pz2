import { useState, useEffect } from 'react';

function DescriptionModal({ isOpen, initialDescription, onClose, onSave }) {
  const [text, setText] = useState('');

  useEffect(() => {
    if (isOpen) setText(initialDescription || '');
  }, [isOpen, initialDescription]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Додати / Редагувати опис</h3>
        <textarea 
          placeholder="Введіть опис для цієї книги..." 
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows="5"
        />
        <div className="modal-actions">
          <button className="btn cancel-btn" onClick={onClose}>Скасувати</button>
          <button className="btn save-btn" onClick={() => onSave(text)}>Зберегти опис</button>
        </div>
      </div>
    </div>
  );
}

export default DescriptionModal;