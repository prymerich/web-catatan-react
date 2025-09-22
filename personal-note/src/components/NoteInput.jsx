import React, { useState } from 'react';

// Hapus import untuk react-quill

function NoteInput({ addNote }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [color, setColor] = useState('#ffffff');
  const titleCharLimit = 50;

  const onTitleChangeHandler = (event) => {
    if (event.target.value.length <= titleCharLimit) {
      setTitle(event.target.value);
    }
  };

  // Kembalikan handler ke versi standar untuk textarea
  const onBodyChangeHandler = (event) => {
    setBody(event.target.value);
  };
  
  const onSubmitHandler = (event) => {
    event.preventDefault();
    addNote({ title, body, color });
    setTitle('');
    setBody('');
    setColor('#ffffff');
  };
  
  const colorOptions = ['#ffffff', '#fecaca', '#fef08a', '#bbf7d0', '#bfdbfe', '#e9d5ff'];

  return (
    <div className="note-input">
      <h2>Buat Catatan</h2>
      <form onSubmit={onSubmitHandler}>
        <p className="note-input__title__char-limit">
          Sisa karakter judul: {titleCharLimit - title.length}
        </p>
        <input
          className="note-input__title"
          type="text"
          placeholder="Ini adalah judul..."
          value={title}
          onChange={onTitleChangeHandler}
          required
        />
        {/* Ganti ReactQuill kembali menjadi textarea */}
        <textarea
          className="note-input__body"
          placeholder="Tuliskan catatanmu di sini..."
          value={body}
          onChange={onBodyChangeHandler}
          required
        ></textarea>
        
        <div className="note-input__actions">
          <div className="color-picker">
            <p>Pilih Warna Latar:</p>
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
          <button type="submit">Buat Catatan</button>
        </div>
      </form>
    </div>
  );
}

export default NoteInput;