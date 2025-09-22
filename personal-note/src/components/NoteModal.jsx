import React from 'react';
import { showFormattedDate } from '../utils';

function NoteModal({ note, onClose }) {
  if (!note) {
    return null;
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{note.title}</h2>
          <button onClick={onClose} className="modal-close-button">&times;</button>
        </div>
        <p className="note-item__date">{showFormattedDate(note.createdAt)}</p>
        {/* Kembalikan ke cara yang aman untuk menampilkan teks */}
        <p className="modal-body">{note.body}</p>
      </div>
    </div>
  );
}

export default NoteModal;