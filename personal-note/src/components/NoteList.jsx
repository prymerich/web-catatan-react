import React from 'react';
import NoteItem from './NoteItem';

// Tambahkan prop onEdit
function NoteList({ notes, onDelete, onToggleArchive, onView, onEdit }) {
  if (notes.length === 0) {
    return <p className="notes-list__empty-message">Tidak ada catatan</p>;
  }

  return (
    <div className="notes-list">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          onDelete={onDelete}
          onToggleArchive={onToggleArchive}
          onView={onView}
          onEdit={onEdit} // Teruskan prop
        />
      ))}
    </div>
  );
}

export default NoteList;