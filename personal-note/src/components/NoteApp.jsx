import React, { useState, useEffect } from 'react';
import NoteHeader from './NoteHeader';
import NoteInput from './NoteInput';
import NoteList from './NoteList';
import NoteModal from './NoteModal';
import NoteEditModal from './NoteEditModal'; // 1. Import modal edit
import { getInitialData } from '../utils/index';

function NoteApp() {
  const [notes, setNotes] = useState(getInitialData());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNote, setSelectedNote] = useState(null);
  const [editingNote, setEditingNote] = useState(null); // 2. State untuk melacak note yang diedit
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.body.className = '';
    document.body.classList.add(`${theme}-theme`);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const addNoteHandler = ({ title, body, color }) => {
    setNotes((prevNotes) => [
      ...prevNotes,
      {
        id: +new Date(),
        title,
        body,
        color,
        archived: false,
        createdAt: new Date().toISOString(),
      },
    ]);
  };

  const deleteNoteHandler = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const toggleArchiveHandler = (id) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, archived: !note.archived } : note
      )
    );
  };

  // 3. Handler untuk proses update
  const updateNoteHandler = ({ id, title, body, color }) => {
    setNotes(notes.map(note => 
      note.id === id ? { ...note, title, body, color } : note
    ));
    setEditingNote(null); // Tutup modal setelah update
  };

  const handleViewNote = (note) => {
    setSelectedNote(note);
  };
  const handleCloseModal = () => {
    setSelectedNote(null);
  };

  // 4. Handler untuk membuka & menutup modal edit
  const handleEditNote = (note) => {
    setEditingNote(note);
  };
  const handleCloseEditModal = () => {
    setEditingNote(null);
  };

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeNotes = filteredNotes.filter((note) => !note.archived);
  const archivedNotes = filteredNotes.filter((note) => note.archived);

  return (
    <div className="note-app">
      <NoteHeader onSearch={setSearchQuery} onToggleTheme={toggleTheme} currentTheme={theme}/>
      <div className="note-app__body">
        <NoteInput addNote={addNoteHandler} />
        <h2>Catatan Aktif</h2>
        <NoteList
          notes={activeNotes}
          onDelete={deleteNoteHandler}
          onToggleArchive={toggleArchiveHandler}
          onView={handleViewNote}
          onEdit={handleEditNote} // 5. Kirim handler edit ke list
        />
        <h2>Arsip</h2>
        <NoteList
          notes={archivedNotes}
          onDelete={deleteNoteHandler}
          onToggleArchive={toggleArchiveHandler}
          onView={handleViewNote}
          onEdit={handleEditNote} // 5. Kirim handler edit ke list
        />
      </div>
      <NoteModal note={selectedNote} onClose={handleCloseModal} />
      
      {/* 6. Render modal edit secara kondisional */}
      <NoteEditModal 
        note={editingNote} 
        onUpdate={updateNoteHandler} 
        onClose={handleCloseEditModal} 
      />
    </div>
  );
}

export default NoteApp;