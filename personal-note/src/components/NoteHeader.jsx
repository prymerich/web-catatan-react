import React from 'react';
import NoteSearch from './NoteSearch';

// Terima prop onToggleTheme dan currentTheme
function NoteHeader({ onSearch, onToggleTheme, currentTheme }) {
  return (
    <div className="note-app__header">
      <h1>Aplikasi Catatan</h1>
      <NoteSearch onSearch={onSearch} />
      <button className="theme-toggle-button" onClick={onToggleTheme}>
        {currentTheme === 'light' ? '🌙 Dark' : '☀️ Light'}
      </button>
    </div>
  );
}

export default NoteHeader;