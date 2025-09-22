import React, { useState, useEffect } from 'react';

function NoteEditModal({ note, onUpdate, onClose }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [color, setColor] = useState('#ffffff');
  const titleCharLimit = 50;

  // useEffect untuk mengisi form ketika 'note' prop berubah (saat modal dibuka)
  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setBody(note.body);
      setColor(note.color || '#ffffff');
    }
  }, [note]);

  if (!note) {
    return null;
  }

  const onTitleChangeHandler = (event) => {
    if (event.target.value.length <= titleCharLimit) {
      setTitle(event.target.value);
    }
  };

  const onBodyChangeHandler = (event) => {
    setBody(event.target.value);
  };

  const onSubmitHandler = (event) => {
    event.preventDefault();
    onUpdate({
      id: note.id, // Pastikan ID dikirim kembali
      title,
      body,
      color,
    });
  };

  const colorOptions = ['#ffffff', '#fecaca', '#fef08a', '#bbf7d0', '#bfdbfe', '#e9d5ff'];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Edit Catatan</h2>
          <button onClick={onClose} className="modal-close-button">&times;</button>
        </div>
        <form onSubmit={onSubmitHandler} className="modal-form">
          <p className="note-input__title__char-limit">
            Sisa karakter judul: {titleCharLimit - title.length}
          </p>
          <input
            className="note-input__title"
            type="text"
            value={title}
            onChange={onTitleChangeHandler}
            required
          />
          <textarea
            className="note-input__body"
            value={body}
            onChange={onBodyChangeHandler}
            required
          ></textarea>
          <div className="note-input__actions">
            <div className="color-picker">
              <div className="color-options">
                {colorOptions.map(c => (
                  <div 
                    key={c}
                    className={`color-option ${color === c ? 'selected' : ''}`}
                    style={{ backgroundColor: c }}
                    onClick={() => setColor(c)}
                  />
                ))}
              </div>
            </div>
            <div className="modal-form__buttons">
              <button type="button" onClick={onClose} className="button-secondary">Batal</button>
              <button type="submit">Simpan</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NoteEditModal;