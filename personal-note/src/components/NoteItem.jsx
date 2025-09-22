import React from 'react';
import { showFormattedDate } from '../utils';

// Tambahkan prop 'onEdit'
function NoteItem({ note, onDelete, onToggleArchive, onView, onEdit }) {
  return (
    <div className="note-item" style={{ backgroundColor: note.color || '#ffffff' }}>
      {/* Tombol Edit Icon */}
      <button className="note-item__edit-button" onClick={() => onEdit(note)}>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
        </svg>
      </button>

      <div className="note-item__content">
        <h3 className="note-item__title">{note.title}</h3>
        <p className="note-item__date">{showFormattedDate(note.createdAt)}</p>
        <p className="note-item__body">{note.body}</p>
      </div>
      <div className="note-item__action">
        <button
          className="note-item__view-button"
          onClick={() => onView(note)}
        >
          Lihat
        </button>
        <button
          className="note-item__delete-button"
          onClick={() => onDelete(note.id)}
        >
          Hapus
        </button>
        <button
          className="note-item__archive-button"
          onClick={() => onToggleArchive(note.id)}
        >
          {note.archived ? 'Pindahkan' : 'Arsipkan'}
        </button>
      </div>
    </div>
  );
}

export default NoteItem;